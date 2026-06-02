import React from 'react';
import {
  Users, ShieldCheck, Lock, Activity, Package, Radio,
  UserPlus, PlusCircle, Settings, BarChart2, Database, ScrollText,
} from 'lucide-react';
import styles from './SuperAdminDashboard.module.scss';

// ─── Stats ────────────────────────────────────────────────────────────────────
const stats = [
  {
    label: 'Total Users',
    value: '12,456',
    change: '+12.5% from last week',
    icon: <Users size={22} />,
    color: '#3b82f6',
    bg: '#eff6ff',
  },
  {
    label: 'Total Admins',
    value: '156',
    change: '+8.2% from last week',
    icon: <ShieldCheck size={22} />,
    color: '#3b82f6',
    bg: '#eff6ff',
  },
  {
    label: 'Total Roles',
    value: '24',
    change: '+2 new roles',
    icon: <Lock size={22} />,
    color: '#10b981',
    bg: '#ecfdf5',
  },
  {
    label: 'System Uptime',
    value: '99.9%',
    change: '+ Excellent',
    icon: <Activity size={22} />,
    color: '#10b981',
    bg: '#ecfdf5',
  },
  {
    label: 'Total Products',
    value: '8,742',
    change: '+15.3% from last week',
    icon: <Package size={22} />,
    color: '#f97316',
    bg: '#fff7ed',
  },
  {
    label: 'Active Sessions',
    value: '342',
    change: 'Live sessions',
    icon: <Radio size={22} />,
    color: '#ef4444',
    bg: '#fef2f2',
    live: true,
  },
];

// ─── User Growth chart points (7 days) ───────────────────────────────────────
const growthPoints = [
  { day: 'May 12', v: 6200 },
  { day: 'May 13', v: 7400 },
  { day: 'May 14', v: 8900 },
  { day: 'May 15', v: 9200 },
  { day: 'May 16', v: 10400 },
  { day: 'May 17', v: 11100 },
  { day: 'May 18', v: 12800 },
];

// ─── Users by Role ────────────────────────────────────────────────────────────
const byRole = [
  { label: 'Super Admin', count: 1,      pct: 0.1,  color: '#7c4dff' },
  { label: 'Admin',       count: 156,    pct: 1.3,  color: '#3b82f6' },
  { label: 'Manager',     count: 342,    pct: 2.8,  color: '#10b981' },
  { label: 'User',        count: 11957,  pct: 95.8, color: '#f59e0b' },
];

// ─── Recent Activity ──────────────────────────────────────────────────────────
const recentActivity = [
  { text: 'New user registered: john.doe@example.com', time: '2 minutes ago',  icon: <Users size={14} />, color: '#7c4dff' },
  { text: 'Role updated: Editor role permissions modified', time: '15 minutes ago', icon: <Lock size={14} />,  color: '#10b981' },
  { text: 'Admin login: admin@example.com',             time: '30 minutes ago', icon: <ShieldCheck size={14} />, color: '#3b82f6' },
];

// ─── Quick Actions ────────────────────────────────────────────────────────────
const quickActions = [
  { label: 'Add New User',     icon: <UserPlus size={22} />,   color: '#7c4dff', bg: '#f5f3ff' },
  { label: 'Create Role',      icon: <PlusCircle size={22} />, color: '#3b82f6', bg: '#eff6ff' },
  { label: 'System Settings',  icon: <Settings size={22} />,   color: '#64748b', bg: '#f8fafc' },
  { label: 'View Reports',     icon: <BarChart2 size={22} />,  color: '#f97316', bg: '#fff7ed' },
  { label: 'Backup System',    icon: <Database size={22} />,   color: '#ef4444', bg: '#fef2f2' },
  { label: 'Audit Logs',       icon: <ScrollText size={22} />, color: '#7c4dff', bg: '#f5f3ff' },
];

// ─── SVG line chart helper ────────────────────────────────────────────────────
const LineChart: React.FC = () => {
  const W = 500, H = 160, pad = 20;
  const max = Math.max(...growthPoints.map(p => p.v));
  const min = Math.min(...growthPoints.map(p => p.v));
  const range = max - min || 1;

  const pts = growthPoints.map((p, i) => ({
    x: pad + (i / (growthPoints.length - 1)) * (W - pad * 2),
    y: H - pad - ((p.v - min) / range) * (H - pad * 2),
    ...p,
  }));

  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const area = `${d} L ${pts[pts.length - 1].x} ${H} L ${pts[0].x} ${H} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={styles.svg}>
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#7c4dff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#7c4dff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#grad)" />
      <path d={d} fill="none" stroke="#7c4dff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="#7c4dff" stroke="#fff" strokeWidth="2" />
      ))}
    </svg>
  );
};

// ─── Donut chart helper ───────────────────────────────────────────────────────
const DonutChart: React.FC = () => {
  const R = 60, cx = 80, cy = 80, stroke = 16;
  const circ = 2 * Math.PI * R;
  let offset = 0;

  const segments = byRole.map(r => {
    const dash = (r.pct / 100) * circ;
    const seg = { ...r, dash, offset };
    offset += dash;
    return seg;
  });

  return (
    <svg width="160" height="160" viewBox="0 0 160 160">
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
      {segments.map((s, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={R}
          fill="none"
          stroke={s.color}
          strokeWidth={stroke}
          strokeDasharray={`${s.dash} ${circ - s.dash}`}
          strokeDashoffset={-s.offset + circ / 4}
          strokeLinecap="butt"
        />
      ))}
    </svg>
  );
};

// ─── Component ────────────────────────────────────────────────────────────────
const SuperAdminDashboard: React.FC = () => {
  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.titleRow}>
            <span className={styles.crown}>👑</span>
            <h1 className={styles.title}>SuperAdmin Dashboard</h1>
          </div>
          <p className={styles.subtitle}>
            Welcome back, Super Admin! Here's what's happening in your system.
          </p>
        </div>
        <div className={styles.dateRange}>
          <span className={styles.calIcon}>📅</span>
          May 12, 2024 – May 18, 2024
          <span className={styles.chevron}>▼</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className={styles.statsGrid}>
        {stats.map((s, i) => (
          <div key={i} className={styles.statCard}>
            <div className={styles.statTop}>
              <div>
                <div className={styles.statLabel}>{s.label}</div>
                <div className={styles.statValue}>{s.value}</div>
                <div className={`${styles.statChange} ${s.live ? styles.live : ''}`}>
                  {s.live && <span className={styles.liveDot} />}
                  {s.change}
                </div>
              </div>
              <div className={styles.statIcon} style={{ background: s.bg, color: s.color }}>
                {s.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className={styles.chartsRow}>
        {/* User Growth */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle}>User Growth</h3>
            <div className={styles.timeSelect}>7 Days ▼</div>
          </div>
          <div className={styles.chartWrap}>
            <div className={styles.yAxis}>
              {['15K', '12K', '9K', '6K', '3K', '0'].map(l => (
                <span key={l}>{l}</span>
              ))}
            </div>
            <div className={styles.chartBody}>
              <LineChart />
              <div className={styles.xAxis}>
                {growthPoints.map(p => (
                  <span key={p.day}>{p.day.replace('May ', 'May\n')}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Users by Role */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Users by Role</h3>
          <div className={styles.donutRow}>
            <DonutChart />
            <div className={styles.legend}>
              {byRole.map((r, i) => (
                <div key={i} className={styles.legendItem}>
                  <span className={styles.legendDot} style={{ background: r.color }} />
                  <span className={styles.legendLabel}>{r.label}</span>
                  <span className={styles.legendVal}>
                    {r.count.toLocaleString()} ({r.pct}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className={styles.bottomRow}>
        {/* System Overview */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>System Overview</h3>
          <div className={styles.sysGrid}>
            <div className={styles.sysItem}>
              <div className={`${styles.sysIconWrap} ${styles.green}`}>✔</div>
              <div>
                <div className={styles.sysItemLabel}>Database Status</div>
                <div className={`${styles.sysItemValue} ${styles.green}`}>Healthy</div>
              </div>
            </div>
            <div className={styles.sysItem}>
              <div className={`${styles.sysIconWrap} ${styles.green}`}>✔</div>
              <div>
                <div className={styles.sysItemLabel}>Server Status</div>
                <div className={`${styles.sysItemValue} ${styles.green}`}>Online</div>
              </div>
            </div>
            <div className={styles.sysItem}>
              <div className={`${styles.sysIconWrap} ${styles.amber}`}>▦</div>
              <div>
                <div className={styles.sysItemLabel}>Storage Used</div>
                <div className={styles.sysItemValue}>65.4%</div>
              </div>
            </div>
            <div className={styles.sysItem}>
              <div className={`${styles.sysIconWrap} ${styles.blue}`}>≋</div>
              <div>
                <div className={styles.sysItemLabel}>Memory Usage</div>
                <div className={styles.sysItemValue}>45.2%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Quick Actions</h3>
          <div className={styles.actionsGrid}>
            {quickActions.map((a, i) => (
              <button key={i} className={styles.actionBtn}>
                <div className={styles.actionIcon} style={{ background: a.bg, color: a.color }}>
                  {a.icon}
                </div>
                <span className={styles.actionLabel}>{a.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className={`${styles.card} ${styles.activityCard}`}>
        <h3 className={styles.cardTitle}>Recent Activity</h3>
        <div className={styles.activityList}>
          {recentActivity.map((a, i) => (
            <div key={i} className={styles.activityItem}>
              <div className={styles.activityIcon} style={{ background: `${a.color}18`, color: a.color }}>
                {a.icon}
              </div>
              <div className={styles.activityBody}>
                <span className={styles.activityText}>{a.text}</span>
                <span className={styles.activityTime}>{a.time}</span>
              </div>
            </div>
          ))}
        </div>
        <button className={styles.viewAllBtn}>View All Activity</button>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
