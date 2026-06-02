import React from 'react';
import { Outlet } from 'react-router-dom';

// Auth is pre-seeded in Redux state as superadmin — no login page needed.
// Guard simply renders children; extend this if a real auth API is added later.
const SuperAdminGuard: React.FC = () => <Outlet />;

export default SuperAdminGuard;
