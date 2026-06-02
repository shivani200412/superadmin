import React from 'react';
import styles from './ToggleSwitch.module.scss';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  label,
  disabled = false,
  size = 'md',
}) => {
  return (
    <label className={`${styles.wrapper} ${disabled ? styles['wrapper--disabled'] : ''}`}>
      <div
        className={`${styles.track} ${styles[`track--${size}`]} ${checked ? styles['track--on'] : ''}`}
        role="switch"
        aria-checked={checked}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={e => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (!disabled) onChange(!checked);
          }
        }}
        onClick={() => { if (!disabled) onChange(!checked); }}
      >
        <span className={`${styles.thumb} ${checked ? styles['thumb--on'] : ''} ${styles[`thumb--${size}`]}`} />
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};

export default ToggleSwitch;
