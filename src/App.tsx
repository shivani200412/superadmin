import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

// Guard (eager)
import SuperAdminGuard from './components/guards/SuperAdminGuard';

// SuperAdmin lazy chunks
const SuperAdminWrapper       = lazy(() => import('./components/layout/SuperAdminWrapper/SuperAdminWrapper'));
const SuperAdminDashboard     = lazy(() => import('./pages/superadmin/dashboard/SuperAdminDashboard'));
const SuperAdminUsers         = lazy(() => import('./pages/superadmin/users/SuperAdminUsers'));
const SuperAdminAdmins        = lazy(() => import('./pages/superadmin/admins/SuperAdminAdmins'));
const SuperAdminRoles         = lazy(() => import('./pages/superadmin/roles/SuperAdminRoles'));
const SuperAdminCategories    = lazy(() => import('./pages/superadmin/categories/SuperAdminCategories'));
const SuperAdminProducts      = lazy(() => import('./pages/superadmin/products/SuperAdminProducts'));
const SuperAdminLeads         = lazy(() => import('./pages/superadmin/leads/SuperAdminLeads'));
const SuperAdminTickets       = lazy(() => import('./pages/superadmin/tickets/SuperAdminTickets'));
const SuperAdminSettings      = lazy(() => import('./pages/superadmin/settings/SuperAdminSettings'));
const SuperAdminAudit         = lazy(() => import('./pages/superadmin/audit/SuperAdminAudit'));
const SuperAdminHealth        = lazy(() => import('./pages/superadmin/health/SuperAdminHealth'));
const SuperAdminNotifications = lazy(() => import('./pages/superadmin/notifications/SuperAdminNotifications'));
const SuperAdminReports       = lazy(() => import('./pages/superadmin/reports/SuperAdminReports'));
const SuperAdminBackup        = lazy(() => import('./pages/superadmin/backup/SuperAdminBackup'));
const SuperAdminApiKeys       = lazy(() => import('./pages/superadmin/apikeys/SuperAdminApiKeys'));

import './styles/global.scss';

const Loader: React.FC = () => (
  <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', background:'#f8fafc' }}>
    <div style={{ width:36, height:36, border:'3px solid #e2e8f0', borderTopColor:'#7c4dff', borderRadius:'50%', animation:'spin 0.7s linear infinite' }} />
    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
  </div>
);

const SA = (C: React.LazyExoticComponent<React.FC>) => (
  <Suspense fallback={<Loader />}><C /></Suspense>
);

const App: React.FC = () => (
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        {/* SuperAdmin — always authenticated, no login needed */}
        <Route element={<SuperAdminGuard />}>
          <Route element={<Suspense fallback={<Loader />}><SuperAdminWrapper /></Suspense>}>
            <Route path="/"                         element={<Navigate to="/superadmin/dashboard" replace />} />
            <Route path="/superadmin"               element={<Navigate to="/superadmin/dashboard" replace />} />

            {/* Management */}
            <Route path="/superadmin/dashboard"     element={SA(SuperAdminDashboard)} />
            <Route path="/superadmin/users"         element={SA(SuperAdminUsers)} />
            <Route path="/superadmin/admins"        element={SA(SuperAdminAdmins)} />
            <Route path="/superadmin/roles"         element={SA(SuperAdminRoles)} />
            <Route path="/superadmin/categories"    element={SA(SuperAdminCategories)} />
            <Route path="/superadmin/products"      element={SA(SuperAdminProducts)} />
            <Route path="/superadmin/leads"         element={SA(SuperAdminLeads)} />
            <Route path="/superadmin/tickets"       element={SA(SuperAdminTickets)} />

            {/* System */}
            <Route path="/superadmin/settings"      element={SA(SuperAdminSettings)} />
            <Route path="/superadmin/audit"         element={SA(SuperAdminAudit)} />
            <Route path="/superadmin/health"        element={SA(SuperAdminHealth)} />
            <Route path="/superadmin/notifications" element={SA(SuperAdminNotifications)} />

            {/* Tools */}
            <Route path="/superadmin/reports"       element={SA(SuperAdminReports)} />
            <Route path="/superadmin/backup"        element={SA(SuperAdminBackup)} />
            <Route path="/superadmin/apikeys"       element={SA(SuperAdminApiKeys)} />
          </Route>
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/superadmin/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  </Provider>
);

export default App;
