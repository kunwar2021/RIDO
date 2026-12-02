/**
 * ==============================================================================
 * RouteEngine — Deterministic Route Distance, Driving Time & Trip Schedule
 * ==============================================================================
 * - Prioritizes actual OSRM / Google Routes distance & duration.
 * - Uses clearly labeled configured fallback speed ONLY when live duration is unavailable.
 * - Separates driving time from intermediate stop dwell, loading/unloading,
 *   mandatory driver breaks, and configured delays.
 * - Calculates consistent total trip duration, transit days, and ETA.
 */

const { getEffectiveConfig, sanitizePositiveNumber } = require('../config/logisticsConfig');

function formatDurationMinutes(totalMins) {
  const safeMins = Math.max(0, Math.round(Number(totalMins) || 0));
  const hrs = Math.floor(safeMins / 60);
  const mins = safeMins % 60;
  return `${hrs}h ${String(mins).padStart(2, '0')}m`;
}

function haversineDistanceKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function estimateFallbackDistanceFromCoords(waypoints = []) {
  const valid = (Array.isArray(waypoints) ? waypoints : []).filter(
    (w) => w && Number.isFinite(Number(w.lat)) && Number.isFinite(Number(w.lng))
  );
  if (valid.length < 2) return 0;
  let total = 0;
  for (let i = 0; i < valid.length - 1; i++) {
    // 1.18 road circuity multiplier over straight-line Haversine
    total += haversineDistanceKm(
      Number(valid[i].lat),
      Number(valid[i].lng),
      Number(valid[i + 1].lat),
      Number(valid[i + 1].lng)
    ) * 1.18;
  }
  return Number(total.toFixed(1));
}

function calculateRouteSummary(input = {}, configOverrides = {}) {
  const cfg = getEffectiveConfig(configOverrides).routing;

  const stops = Array.isArray(input.stops) ? input.stops : [];
  const waypoints = Array.isArray(input.waypoints) ? input.waypoints : [];

  let distanceKm = sanitizePositiveNumber(input.distanceKm, 0);
  let distanceSource = 'Caller Distance';
  if (distanceKm <= 0) {
    const osrmDistMeters = sanitizePositiveNumber(input.osrmDistanceMeters, 0);
    if (osrmDistMeters > 0) {
      distanceKm = Number((osrmDistMeters / 1000).toFixed(1));
      distanceSource = 'OSRM Actual Distance';
    } else if (waypoints.length >= 2) {
      distanceKm = estimateFallbackDistanceFromCoords(waypoints);
      distanceSource = 'Haversine Road Estimate';
    } else {
      // Deterministic route estimation only if caller gave names without coords/distance
      distanceKm = Number((Math.max(45, 220 + stops.length * 45)).toFixed(1));
      distanceSource = 'Nominal Corridor Estimate';
    }
  } else if (input.distanceSource) {
    distanceSource = input.distanceSource;
  }

  // Driving Duration: Prefer OSRM / Google actual duration over fixed fallback speed
  const rawDurationSeconds = sanitizePositiveNumber(
    input.osrmDurationSeconds ?? input.durationSeconds ?? input.googleDurationSeconds,
    0
  );
  const rawDurationMinutes = sanitizePositiveNumber(
    input.osrmDurationMinutes ?? input.durationMinutes ?? input.googleDurationMinutes,
    0
  );

  let drivingMinutes = 0;
  let speedSource = '';
  let isFallbackSpeed = false;

  if (rawDurationSeconds > 0) {
    drivingMinutes = Math.max(cfg.minDrivingMinutes, Math.round(rawDurationSeconds / 60));
    speedSource = input.durationProvider || input.provider || 'OSRM Live Route Duration';
  } else if (rawDurationMinutes > 0) {
    drivingMinutes = Math.max(cfg.minDrivingMinutes, Math.round(rawDurationMinutes));
    speedSource = input.durationProvider || input.provider || 'OSRM Live Route Duration';
  } else {
    isFallbackSpeed = true;
    const fallbackSpeed = sanitizePositiveNumber(input.fallbackSpeedKmh, cfg.fallbackAverageSpeedKmh) || 55;
    drivingMinutes = Math.max(cfg.minDrivingMinutes, Math.round((distanceKm / fallbackSpeed) * 60));
    speedSource = `Fallback Assumed Speed (${fallbackSpeed} km/h)`;
  }

  const effectiveAvgSpeedKmh = drivingMinutes > 0
    ? Number((distanceKm / (drivingMinutes / 60)).toFixed(1))
    : cfg.fallbackAverageSpeedKmh;

  // Non-driving trip time components:
  // 1. Intermediate stop dwell time
  const intermediateStopsCount = stops.length;
  const stopDwellMinutes = input.stopDwellMinutes !== undefined
    ? sanitizePositiveNumber(input.stopDwellMinutes, 0)
    : stops.reduce((sum, s) => {
        const customDwell = typeof s === 'object' && s !== null ? sanitizePositiveNumber(s.dwellMinutes, NaN) : NaN;
        return sum + (Number.isFinite(customDwell) ? customDwell : cfg.perIntermediateStopDwellMinutes);
      }, 0);

  // 2. Loading & unloading turnaround (origin + destination)
  const loadingUnloadingMinutes = input.loadingUnloadingMinutes !== undefined
    ? sanitizePositiveNumber(input.loadingUnloadingMinutes, 0)
    : cfg.loadingUnloadingMinutes;

  // 3. Mandatory driver breaks based on continuous driving blocks
  const drivingHours = drivingMinutes / 60;
  const breakCount = drivingHours > cfg.continuousDrivingHoursBeforeBreak
    ? Math.floor(drivingHours / cfg.continuousDrivingHoursBeforeBreak)
    : 0;
  const overnightCount = drivingHours > cfg.maxDailyDrivingHours
    ? Math.floor((drivingHours - 0.01) / cfg.maxDailyDrivingHours)
    : 0;

  const breakMinutes = input.driverBreakMinutes !== undefined
    ? sanitizePositiveNumber(input.driverBreakMinutes, 0)
    : (breakCount * cfg.breakDurationMinutes) + (overnightCount * cfg.overnightRestMinutes);

  // 4. Additional configured delays (traffic, border checkpost, etc.)
  const configuredDelayMinutes = sanitizePositiveNumber(
    input.configuredDelayMinutes ?? input.delayMinutes,
    cfg.defaultConfiguredDelayMinutes
  );

  const operationalBufferMinutes = stopDwellMinutes + loadingUnloadingMinutes + breakMinutes + configuredDelayMinutes;
  const totalDurationMinutes = drivingMinutes + operationalBufferMinutes;
  const totalDurationHours = Number((totalDurationMinutes / 60).toFixed(2));
  const drivingHoursRounded = Number((drivingMinutes / 60).toFixed(2));

  const transitDays = Math.max(1, Math.ceil(totalDurationHours / cfg.maxWorkingHoursPerTransitDay));

  const departureTimestamp = sanitizePositiveNumber(input.departureTimestamp, Date.now());
  const estimatedArrivalTimestamp = departureTimestamp + totalDurationMinutes * 60 * 1000;
  const estimatedArrivalIso = new Date(estimatedArrivalTimestamp).toISOString();

  return {
    origin: input.origin || 'Origin Hub',
    destination: input.destination || 'Destination Hub',
    intermediateStopsCount,
    distanceKm: Number(distanceKm.toFixed(1)),
    distanceSource,
    effectiveAvgSpeedKmh,
    speedSource,
    isFallbackSpeed,
    drivingMinutes,
    drivingHours: drivingHoursRounded,
    drivingFormatted: formatDurationMinutes(drivingMinutes),
    stopDwellMinutes,
    loadingUnloadingMinutes,
    breakMinutes,
    breakCount,
    overnightCount,
    configuredDelayMinutes,
    operationalBufferMinutes,
    totalDurationMinutes,
    totalDurationHours,
    totalDurationFormatted: formatDurationMinutes(totalDurationMinutes),
    durationMinutes: totalDurationMinutes,
    durationHours: totalDurationHours,
    durationFormatted: formatDurationMinutes(totalDurationMinutes),
    transitDays,
    departureTimestamp,
    estimatedArrivalTimestamp,
    estimatedArrivalIso,
    tollsEstimatedCount: Array.isArray(input.tolls) ? input.tolls.length : Math.max(1, Math.floor(distanceKm / 75))
  };
}

module.exports = {
  calculateRouteSummary,
  formatDurationMinutes,
  haversineDistanceKm,
  estimateFallbackDistanceFromCoords
};
