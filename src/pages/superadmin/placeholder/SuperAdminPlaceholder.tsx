import React from 'react';
import { useLocation } from 'react-router-dom';
import styles from './SuperAdminPlaceholder.module.scss';

const ICON_MAP: Record<string, string> = {
  admins:        '🛡️',
  roles:         '🔐',
  categories:    '🏷️',
  products:      '📦',
  tickets:       '🎫',
  audit:         '📋',
  health:        '💊',
  notifications: '🔔',
  reports:       '📊',
  backup:        '💾',
  apikeys:       '🔑',
};

const TITLE_MAP: Record<string, string> = {
  admins:        'Admins',
  roles:         'Roles & Permissions',
  categories:    'Categories',
  products:      'Products',
  tickets:       'Service Tickets',
  audit:         'Audit Logs',
  health:        'System Health',
  notifications: 'Notifications',
  reports:       'Reports',
  backup:        'Backup',
  apikeys:       'API Keys',
};

const SuperAdminPlaceholder: React.FC = () => {
  const { pathname } = useLocation();
  const segment = pathname.split('/').pop() ?? '';
  const icon  = ICON_MAP[segment]  ?? '🚧';
  const title = TITLE_MAP[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1);

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.icon}>{icon}</div>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.sub}>This section is under development.</p>
        <div className={styles.badge}>Coming Soon</div>
      </div>
    </div>
  );
};

export default SuperAdminPlaceholder;
