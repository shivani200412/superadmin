import React from 'react';
import { Bell, Sun } from 'lucide-react';
import { useAppSelector } from '../../../hooks/useAppDispatch';
import styles from './SuperAdminNavbar.module.scss';

interface Props {
  onMobileToggle: () => void;
}

const SuperAdminNavbar: React.FC<Props> = ({ onMobileToggle }) => {
  const { name, avatar } = useAppSelector(s => s.auth);

  return (
    <header className={styles.navbar}>
      <button className={styles.menuBtn} onClick={onMobileToggle} aria-label="Toggle sidebar">
        <span /><span /><span />
      </button>

      <div className={styles.right}>
        <button className={styles.iconBtn} aria-label="Toggle theme">
          <Sun size={18} />
        </button>
        <button className={styles.iconBtn} aria-label="Notifications">
          <Bell size={18} />
          <span className={styles.notifDot}>5</span>
        </button>
        <div className={styles.userChip}>
          <div className={styles.avatar}>{avatar || 'SA'}</div>
          <div className={styles.userMeta}>
            <span className={styles.userName}>{name || 'Super Admin'}</span>
            <span className={styles.userRole}>superadmin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default SuperAdminNavbar;
