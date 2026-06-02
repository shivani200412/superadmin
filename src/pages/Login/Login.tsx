import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { login } from '../../features/auth/authSlice';
import type { AppRole } from '../../types';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';
import styles from './Login.module.scss';

const DEMO_ACCOUNTS: Record<string, { role: AppRole; name: string; email: string; avatar: string }> = {
  'superadmin@example.com': { role: 'superadmin', name: 'Super Admin', email: 'superadmin@example.com', avatar: 'SA' },
  'admin@example.com':      { role: 'admin',      name: 'Alice Admin',  email: 'admin@example.com',      avatar: 'AA' },
  'user@example.com':       { role: 'user',       name: 'John User',    email: 'user@example.com',       avatar: 'JU' },
};

const ROLE_REDIRECT: Record<AppRole, string> = {
  superadmin: '/superadmin/dashboard',
  admin:      '/dashboard',
  user:       '/dashboard',
};

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [loading, setLoading]   = useState(false);
  const [email, setEmail]       = useState('superadmin@example.com');
  const [password, setPassword] = useState('password123');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const account = DEMO_ACCOUNTS[email] ?? {
        role: 'user' as AppRole,
        name: 'Guest User',
        email,
        avatar: 'GU',
      };
      dispatch(login(account));
      setLoading(false);
      navigate(ROLE_REDIRECT[account.role]);
    }, 1000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.glow} />
      <Card className={styles.loginCard} padding="lg">
        <div className={styles.header}>
          <div className={styles.logoIcon}>SA</div>
          <h1 className={styles.logoText}>SuperAdmin</h1>
          <p className={styles.subtitle}>Secure Admin Portal</p>
        </div>

        <form onSubmit={handleLogin} className={styles.form}>
          <Input
            label="Email Address"
            placeholder="admin@example.com"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            required
          />
          <div className={styles.options}>
            <label className={styles.remember}>
              <input type="checkbox" defaultChecked /> Remember me
            </label>
            <a href="#" className={styles.forgot}>Forgot password?</a>
          </div>
          <Button type="submit" fullWidth isLoading={loading} className={styles.submitBtn}>
            Sign In
          </Button>
        </form>

        <div className={styles.footer}>
          <span>Demo: superadmin@example.com / admin@example.com / user@example.com</span>
        </div>
      </Card>
    </div>
  );
};

export default Login;
