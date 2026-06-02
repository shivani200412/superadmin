import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, Menu } from 'lucide-react';
import { useAppSelector } from '../../../hooks/useAppDispatch';
import styles from './Navbar.module.scss';

interface NavbarProps {
  onMobileToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMobileToggle }) => {
  const location = useLocation();
  const { name, avatar } = useAppSelector(s => s.auth);

  const getBreadcrumb = () => {
    const path = location.pathname.split('/').filter(Boolean)[0] || 'dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ');
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.navLeft}>
        <button className={styles.toggleBtn} onClick={onMobileToggle}>
          <Menu size={20} />
        </button>
        <div className={styles.breadcrumb}>
          Super Admin / <span>{getBreadcrumb()}</span>
        </div>
      </div>

      <div className={styles.navRight}>
        <button className={styles.iconBtn}><Search size={18} /></button>
        <button className={styles.iconBtn}>
          <Bell size={18} />
          <span className={styles.dot}></span>
        </button>
        <div className={styles.profileChip}>
          <div className={styles.avatarXs}>{avatar}</div>
          <span className={styles.profileName}>{name.split(' ')[0]}</span>
          <span className={styles.arrow}>▼</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
