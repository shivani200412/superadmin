import React from 'react';
import { Search } from 'lucide-react';
import styles from './Input.module.scss';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  error?: string;
  variant?: 'default' | 'search';
}

const Input: React.FC<InputProps> = ({
  label,
  icon,
  error,
  variant = 'default',
  className = '',
  id,
  ...rest
}) => {
  const inputId = id ?? `input-${Math.random().toString(36).slice(2)}`;
  return (
    <div className={`${styles.field} ${className}`}>
      {label && <label htmlFor={inputId} className={styles.label}>{label}</label>}
      <div className={`${styles.wrapper} ${variant === 'search' ? styles['wrapper--search'] : ''} ${error ? styles['wrapper--error'] : ''}`}>
        {variant === 'search' && (
          <span className={styles.icon}><Search size={15} /></span>
        )}
        {icon && variant !== 'search' && (
          <span className={styles.icon}>{icon}</span>
        )}
        <input id={inputId} className={styles.input} {...rest} />
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default Input;
