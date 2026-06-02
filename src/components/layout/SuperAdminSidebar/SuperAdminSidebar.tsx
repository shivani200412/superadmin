import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, ShieldCheck, Tag, Package,
  Settings, ScrollText, Activity, Bell, BarChart2,
  Database, Key, UserCog, Ticket,
} from 'lucide-react';
import { useAppSelector } from '../../../hooks/useAppDispatch';
import styles from './SuperAdminSidebar.module.scss';

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

const navGroups = [
  {
    section: 'MANAGEMENT',
    items: [
      { to: '/superadmin/dashboard', label: 'Dashboard',         icon: <LayoutDashboard size={18} /> },
      { to: '/superadmin/users',     label: 'Users',             icon: <Users size={18} /> },
      { to: '/superadmin/admins',    label: 'Admins',            icon: <UserCog size={18} /> },
      { to: '/superadmin/roles',     label: 'Roles & Permissions', icon: <ShieldCheck size={18} /> },
      { to: '/superadmin/categories',label: 'Categories',        icon: <Tag size={18} /> },
      { to: '/superadmin/products',  label: 'Products',          icon: <Package size={18} /> },
      { to: '/superadmin/tickets',   label: 'Tickets',           icon: <Ticket size={18} /> },
    ],
  },
  {
    section: 'SYSTEM',
    items: [
      { to: '/superadmin/settings',  label: 'Settings',          icon: <Settings size={18} /> },
      { to: '/superadmin/audit',     label: 'Audit Logs',        icon: <ScrollText size={18} /> },
      { to: '/superadmin/health',    label: 'System Health',     icon: <Activity size={18} /> },
      { to: '/superadmin/notifications', label: 'Notifications', icon: <Bell size={18} /> },
    ],
  },
  {
    section: 'TOOLS',
    items: [
      { to: '/superadmin/reports',   label: 'Reports',           icon: <BarChart2 size={18} /> },
      { to: '/superadmin/backup',    label: 'Backup',            icon: <Database size={18} /> },
      { to: '/superadmin/apikeys',   label: 'API Keys',          icon: <Key size={18} /> },
    ],
  },
];

const SuperAdminSidebar: React.FC<Props> = ({ collapsed, onToggle }) => {
  const { name, avatar, email } = useAppSelector(s => s.auth);

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      {/* Logo */}
      <div className={styles.logoContainer} onClick={onToggle}>
        <div className={styles.logoIcon}>
          <span>👑</span>
        </div>
        {!collapsed && <span className={styles.logoText}>SuperAdmin Panel</span>}
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        {navGroups.map(group => (
          <React.Fragment key={group.section}>
            {!collapsed && <span className={styles.sectionLabel}>{group.section}</span>}
            {group.items.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/superadmin/dashboard'}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.icon}>{item.icon}</span>
                {!collapsed && <span className={styles.label}>{item.label}</span>}
              </NavLink>
            ))}
          </React.Fragment>
        ))}
      </nav>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.accessBadge}>
          {!collapsed && (
            <>
              <span className={styles.badgeIcon}>👑</span>
              <div>
                <div className={styles.badgeTitle}>SuperAdmin Access</div>
                <div className={styles.badgeSub}>Full system control</div>
              </div>
            </>
          )}
          {collapsed && <span className={styles.badgeIcon}>👑</span>}
        </div>
        <div className={styles.userRow}>
          <div className={styles.avatar}>{avatar || 'SA'}</div>
          {!collapsed && (
            <div className={styles.userInfo}>
              <span className={styles.userName}>{name || 'Super Admin'}</span>
              <span className={styles.userRole}>{email || 'superadmin'}</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default SuperAdminSidebar;
