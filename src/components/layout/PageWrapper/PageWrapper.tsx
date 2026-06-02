import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAppSelector } from '../../../hooks/useAppDispatch';
import { selectIsAuthenticated, selectIsSuperAdmin } from '../../../features/auth/roleSelectors';
import Sidebar from '../Sidebar';
import Navbar from '../Navbar';
import styles from './PageWrapper.module.scss';

const PageWrapper: React.FC = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isSuperAdmin    = useAppSelector(selectIsSuperAdmin);
  const [collapsed, setCollapsed] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isSuperAdmin)     return <Navigate to="/superadmin/dashboard" replace />;

  return (
    <div className={styles.layout}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className={styles.mainWrapper}>
        <Navbar onMobileToggle={() => setCollapsed(!collapsed)} />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PageWrapper;
