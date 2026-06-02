import React from 'react';
import styles from './SelectDropdown.module.scss';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectDropdownProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

const SelectDropdown: React.FC<SelectDropdownProps> = ({
  label,
  options,
  error,
  className = '',
  id,
  ...rest
}) => {
  const selectId = id ?? `select-${Math.random().toString(36).slice(2)}`;
  return (
    <div className={`${styles.field} ${className}`}>
      {label && <label htmlFor={selectId} className={styles.label}>{label}</label>}
      <div className={`${styles.wrapper} ${error ? styles['wrapper--error'] : ''}`}>
        <select id={selectId} className={styles.select} {...rest}>
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <span className={styles.arrow}>▾</span>
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default SelectDropdown;
