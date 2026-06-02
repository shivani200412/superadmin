import React, { useState } from 'react';
import { Save, Bell, Shield, Globe, Database, Palette } from 'lucide-react';
import styles from './SuperAdminSettings.module.scss';

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  desc?: string;
}

const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label, desc }) => (
  <div className={styles.toggleRow}>
    <div>
      <div className={styles.toggleLabel}>{label}</div>
      {desc && <div className={styles.toggleDesc}>{desc}</div>}
    </div>
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`${styles.toggle} ${checked ? styles.on : ''}`}
    >
      <span className={styles.thumb} />
    </button>
  </div>
);

const SuperAdminSettings: React.FC = () => {
  const [notifEmail, setNotifEmail]   = useState(true);
  const [notifSlack, setNotifSlack]   = useState(false);
  const [twoFA, setTwoFA]             = useState(true);
  const [auditLog, setAuditLog]       = useState(true);
  const [maintenance, setMaintenance] = useState(false);
  const [darkMode, setDarkMode]       = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.subtitle}>Manage system-wide configuration</p>
      </div>

      <div className={styles.grid}>
        {/* General */}
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <Globe size={18} />
            <span>General</span>
          </div>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Platform Name</label>
              <input className={styles.input} defaultValue="SuperAdmin Panel" />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Support Email</label>
              <input className={styles.input} defaultValue="support@example.com" type="email" />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Timezone</label>
              <select className={styles.input}>
                <option>UTC+0 (London)</option>
                <option>UTC+5:30 (India)</option>
                <option>UTC-5 (New York)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <Bell size={18} />
            <span>Notifications</span>
          </div>
          <Toggle checked={notifEmail}  onChange={() => setNotifEmail(v => !v)}  label="Email Alerts"  desc="Send critical alerts via email" />
          <Toggle checked={notifSlack}  onChange={() => setNotifSlack(v => !v)}  label="Slack Alerts"  desc="Push alerts to Slack channel" />
        </div>

        {/* Security */}
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <Shield size={18} />
            <span>Security</span>
          </div>
          <Toggle checked={twoFA}   onChange={() => setTwoFA(v => !v)}   label="Two-Factor Authentication" desc="Require 2FA for all admins" />
          <Toggle checked={auditLog} onChange={() => setAuditLog(v => !v)} label="Audit Logging"            desc="Log all admin actions" />
          <div className={styles.field} style={{ marginTop: 16 }}>
            <label className={styles.fieldLabel}>Session Timeout (minutes)</label>
            <input className={styles.input} type="number" defaultValue={60} min={5} max={1440} />
          </div>
        </div>

        {/* System */}
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <Database size={18} />
            <span>System</span>
          </div>
          <Toggle checked={maintenance} onChange={() => setMaintenance(v => !v)} label="Maintenance Mode" desc="Show maintenance page to users" />
          <div className={styles.field} style={{ marginTop: 16 }}>
            <label className={styles.fieldLabel}>Max Upload Size (MB)</label>
            <input className={styles.input} type="number" defaultValue={50} min={1} />
          </div>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Backup Frequency</label>
            <select className={styles.input}>
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
        </div>

        {/* Appearance */}
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <Palette size={18} />
            <span>Appearance</span>
          </div>
          <Toggle checked={darkMode} onChange={() => setDarkMode(v => !v)} label="Dark Mode" desc="Enable dark theme for admin panel" />
          <div className={styles.field} style={{ marginTop: 16 }}>
            <label className={styles.fieldLabel}>Accent Color</label>
            <div className={styles.colorRow}>
              {['#7c4dff', '#3b82f6', '#10b981', '#f97316', '#ef4444'].map(c => (
                <button key={c} className={styles.colorDot} style={{ background: c }} aria-label={c} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.cancelBtn}>Reset to Defaults</button>
        <button className={styles.saveBtn}>
          <Save size={15} /> Save Changes
        </button>
      </div>
    </div>
  );
};

export default SuperAdminSettings;
