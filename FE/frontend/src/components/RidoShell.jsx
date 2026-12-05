// ==============================================================================
// RidoShell: 100% Native React Application Shell (Lecture 53: Layout + Outlet)
// Uses native ES module RIDO engines (zero external script tags), React Router,
// Context API (AuthContext & RidoContext), Axios, and exact RIDO UI components.
// ==============================================================================
import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRido } from '../context/RidoContext';
import { initRidoEngines } from '../engine';

import NavbarSection from './rido/NavbarSection';
import LandingSection from './rido/LandingSection';
import AuthSection from './rido/AuthSection';
import SidebarSection from './rido/SidebarSection';
import OperationsSection from './rido/OperationsSection';
import DriverDashboardSection from './rido/DriverDashboardSection';
import DriverVehicleSection from './rido/DriverVehicleSection';
import OptimizerSection from './rido/OptimizerSection';
import FleetSection from './rido/FleetSection';
import StopsSection from './rido/StopsSection';
import SimulatorSection from './rido/SimulatorSection';
import AnalyticsSection from './rido/AnalyticsSection';
import LiveTrackingSection from './rido/LiveTrackingSection';
import SettingsSection from './rido/SettingsSection';
import ModalsSection from './rido/ModalsSection';
import CloudApiModal from './CloudApiModal';
import CurriculumLabModal from './CurriculumLabModal';

export function pathToView(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/landing') return 'landing';
  if (clean === '/auth' || clean === '/login' || clean === '/register') return 'auth';
  if (clean === '/dashboard' || clean === '/operations') return 'operations';
  if (clean.startsWith('/fleet/')) return 'fleet';
  return clean.slice(1);
}

export function viewToPath(viewId) {
  if (!viewId || viewId === 'landing') return '/';
  if (viewId === 'dashboard') return '/operations';
  return `/${viewId}`;
}

export default function RidoShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const { role, syncFromStorage } = useAuth();
  const { setActiveView, setEnginesReady, enginesReady } = useRido();

  const navigateRef = useRef(navigate);
  const locationRef = useRef(location);
  const bootRef = useRef(false);

  navigateRef.current = navigate;
  locationRef.current = location;

  // 1. Initialize native RIDO ES-module engines once React mounts the UI DOM
  useEffect(() => {
    if (bootRef.current) return;
    bootRef.current = true;

    const initialView = pathToView(locationRef.current.pathname);
    const initialMode =
      locationRef.current.pathname === '/login'
        ? 'login'
        : locationRef.current.pathname === '/register'
          ? 'signup'
          : null;

    initRidoEngines({
      initialView,
      initialMode,
      onAuthChange: syncFromStorage,
      onNavigate: (target) => {
        setActiveView(target);
        const nextPath = viewToPath(target);
        if (locationRef.current.pathname !== nextPath && !locationRef.current.pathname.startsWith('/fleet/')) {
          navigateRef.current(nextPath);
        } else if (locationRef.current.pathname.startsWith('/fleet/') && target !== 'fleet') {
          navigateRef.current(nextPath);
        }
      },
    });

    setEnginesReady(true);
  }, [setActiveView, setEnginesReady, syncFromStorage]);

  // 2. Sync body role class whenever auth role changes
  useEffect(() => {
    document.body.classList.remove('role-guest', 'role-driver', 'role-company');
    if (role === 'driver') {
      document.body.classList.add('role-driver');
    } else if (role === 'company' || role === 'admin') {
      document.body.classList.add('role-company');
    } else {
      document.body.classList.add('role-guest');
    }
  }, [role]);

  // 3. Sync browser URL changes (Back / Forward / Link) -> RIDO view state
  useEffect(() => {
    if (!enginesReady || !window.App) return;
    const targetView = pathToView(location.pathname);
    if (location.pathname === '/login') {
      window.App.toggleAuthMode?.('login');
    } else if (location.pathname === '/register') {
      window.App.toggleAuthMode?.('signup');
    }
    if (window.App.activeView !== targetView) {
      window.App._origNavigateTo?.(targetView);
      setActiveView(window.App.activeView || targetView);
    }
  }, [location.pathname, enginesReady, setActiveView]);

  return (
    <>
      <Outlet />

      <div id="app" className="app-layout w-full">
        <NavbarSection />

        <main className="content-body w-full bg-slate-50 pb-20 lg:pb-8">
          <LandingSection />
          <AuthSection />

          {/* ENTERPRISE UNIFIED APP SHELL (Persistent Left Sidebar Across All Pages) */}
          <div
            id="rido-app-shell"
            className="w-full max-w-[1780px] mx-auto flex flex-col lg:flex-row items-start gap-5 p-3 sm:p-5 lg:p-6"
            style={{ display: 'none' }}
          >
            <SidebarSection />

            <div className="flex-1 min-w-0 w-full" id="rido-views-host">
              <OperationsSection />
              <DriverDashboardSection />
              <DriverVehicleSection />
              <OptimizerSection />
              <FleetSection />
              <StopsSection />
              <SimulatorSection />
              <AnalyticsSection />
              <LiveTrackingSection />
              <SettingsSection />
            </div>
          </div>
        </main>
      </div>

      <ModalsSection />
      <CloudApiModal />
      <CurriculumLabModal />
    </>
  );
}
