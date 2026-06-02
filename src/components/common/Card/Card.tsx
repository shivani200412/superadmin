import React from 'react';
import styles from './Card.module.scss';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glowing?: boolean;
  hoverable?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glowing = false,
  hoverable = false,
  padding = 'md',
}) => {
  const cls = [
    styles.card,
    glowing ? styles['card--glow'] : '',
    hoverable ? styles['card--hoverable'] : '',
    styles[`card--pad-${padding}`],
    className,
  ].filter(Boolean).join(' ');

  return <div className={cls}>{children}</div>;
};

export default Card;
