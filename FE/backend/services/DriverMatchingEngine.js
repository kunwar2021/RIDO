/**
 * ==============================================================================
 * DriverMatchingEngine — Driver Availability, Eligibility & Scoring
 * ==============================================================================
 */

const { sanitizePositiveNumber } = require('../config/logisticsConfig');

const UNAVAILABLE_DRIVER_STATES = new Set([
  'unavailable',
  'off-duty',
  'off_duty',
  'on-leave',
  'on_leave',
  'in-transit',
  'in_transit',
  'en-route',
  'en_route',
  'busy',
  'assigned',
  'suspended'
]);

const ACTIVE_TRIP_STATUSES = new Set(['Assigned', 'In-Transit', 'In Transit', 'En-Route', 'Active', 'IN_TRANSIT', 'ASSIGNED']);

function evaluateDriver(vehicle = {}, cargoType = 'General Cargo', activeTrips = []) {
  const driverId = vehicle.driverId || `drv-${vehicle.id || vehicle.customId || 'unknown'}`;
  const driverName = String(vehicle.driverName || vehicle.driver || '').trim();

  if (!driverName || driverName.toLowerCase() === 'unassigned') {
    return {
      driverId,
      driverName: 'Unassigned',
      isAvailable: false,
      rejectionReason: 'No driver assigned to this vehicle',
      driverScore: 0
    };
  }

  const rawStatus = String(vehicle.driverStatus || 'available').trim().toLowerCase();
  if (UNAVAILABLE_DRIVER_STATES.has(rawStatus)) {
    return {
      driverId,
      driverName,
      driverStatus: rawStatus,
      isAvailable: false,
      rejectionReason: `Driver ${driverName} is currently '${vehicle.driverStatus}'`,
      driverScore: 0
    };
  }

  const busyOnActiveTrip = (Array.isArray(activeTrips) ? activeTrips : []).some((t) => {
    if (!t || !ACTIVE_TRIP_STATUSES.has(String(t.status || ''))) return false;
    const sameId = t.driverId && driverId && String(t.driverId) === String(driverId);
    const sameName = t.driverName && driverName && String(t.driverName).trim().toLowerCase() === driverName.toLowerCase();
    return Boolean(sameId || sameName);
  });

  if (busyOnActiveTrip) {
    return {
      driverId,
      driverName,
      driverStatus: 'assigned',
      isAvailable: false,
      rejectionReason: `Driver ${driverName} already has an active dispatched trip`,
      driverScore: 0
    };
  }

  if (cargoType === 'Hazardous' && vehicle.hazmatCertified === false) {
    return {
      driverId,
      driverName,
      driverStatus: rawStatus,
      isAvailable: false,
      rejectionReason: `Driver/vehicle is not hazmat-certified for '${cargoType}'`,
      driverScore: 0
    };
  }

  const rating = Math.min(5, Math.max(1, sanitizePositiveNumber(vehicle.rating, 4.7)));
  const onTimeRate = Math.min(100, Math.max(0, sanitizePositiveNumber(vehicle.onTimeRate, 95)));
  const tripsCompleted = sanitizePositiveNumber(vehicle.tripsCompleted, 100);
  const pickupEtaMinutes = Math.max(1, sanitizePositiveNumber(vehicle.pickupEtaMinutes, parseInt(vehicle.pickupEta, 10) || 30));

  // Weighted reliability score 0..100 (60% rating, 40% on-time rate)
  const ratingNormalized = ((rating - 3.0) / 2.0) * 100; // 3.0->0, 5.0->100
  const reliabilityScore = Math.max(0, Math.min(100, Math.round(ratingNormalized * 0.6 + onTimeRate * 0.4)));

  return {
    driverId,
    driverName,
    driverStatus: 'available',
    rating,
    onTimeRate,
    tripsCompleted,
    pickupEtaMinutes,
    pickupEtaFormatted: vehicle.pickupEta || `${pickupEtaMinutes} min`,
    isAvailable: true,
    rejectionReason: null,
    driverScore: reliabilityScore
  };
}

module.exports = {
  evaluateDriver,
  UNAVAILABLE_DRIVER_STATES,
  ACTIVE_TRIP_STATUSES
};
