import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import SuperAdminSidebar from '../SuperAdminSidebar/SuperAdminSidebar';
import SuperAdminNavbar from '../SuperAdminNavbar/SuperAdminNavbar';
import styles from './SuperAdminWrapper.module.scss';

const SuperAdminWrapper: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={styles.layout}>
      <SuperAdminSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
      />
      <div className={styles.main}>
        <SuperAdminNavbar onMobileToggle={() => setCollapsed(c => !c)} />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SuperAdminWrapper;
