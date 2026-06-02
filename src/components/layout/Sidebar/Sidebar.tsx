import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Scissors, ToggleLeft, ScrollText, Ticket, PhoneCall } from 'lucide-react';
import { useAppSelector } from '../../../hooks/useAppDispatch';
import styles from './Sidebar.module.scss';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const { name, avatar } = useAppSelector(s => s.auth);

  const navItems = [
    { to: '/dashboard',        label: 'Dashboard',       icon: <LayoutDashboard size={18} />, section: 'Overview'    },
    { to: '/users',            label: 'Users',           icon: <Users size={18} />,           section: 'Management', badge: 8 },
    { to: '/salons',           label: 'Salons',          icon: <Scissors size={18} />,        section: 'Management', badge: 2 },
    { to: '/service-tickets',  label: 'Tickets',         icon: <Ticket size={18} />,          section: 'Management', badge: 3 },
    { to: '/feature-control',  label: 'Feature Control', icon: <ToggleLeft size={18} />,      section: 'Control'     },
    { to: '/system-logs',      label: 'System Logs',     icon: <ScrollText size={18} />,      section: 'Control'     },
    { to: '/registration',     label: 'Registration',    icon: <PhoneCall size={18} />,       section: 'Control'     },
  ];

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.logoContainer} onClick={onToggle} style={{ cursor: 'pointer' }}>
        <div className={styles.logoIcon}>SA</div>
        <div className={styles.logoText}>SalonHub</div>
      </div>

      <div className={styles.navSections}>
        {['Overview', 'Management', 'Control'].map(section => (
          <React.Fragment key={section}>
            {!collapsed && <span className={styles.sectionLabel}>{section}</span>}
            {navItems.filter(item => item.section === section).map(item => (
              <NavLink 
                key={item.to} 
                to={item.to} 
                className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
              >
                <span className={styles.icon}>{item.icon}</span>
                <span className={styles.label}>{item.label}</span>
                {item.badge && !collapsed && <span className={styles.badge}>{item.badge}</span>}
              </NavLink>
            ))}
          </React.Fragment>
        ))}
      </div>

      <div className={styles.footer}>
        <div className={styles.userProfile}>
          <div className={styles.avatar}>{avatar}</div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{name}</span>
            <span className={styles.userRole}>Super Admin</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
