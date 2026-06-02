import React from 'react';
import styles from './SuperAdminHealth.module.scss';

const METRICS = [
  { label: 'CPU Usage',     value: 32,  unit: '%',  color: '#10b981', status: 'Normal'   },
  { label: 'Memory Usage',  value: 45,  unit: '%',  color: '#3b82f6', status: 'Normal'   },
  { label: 'Storage Used',  value: 65,  unit: '%',  color: '#f97316', status: 'Moderate' },
  { label: 'Network I/O',   value: 18,  unit: '%',  color: '#7c4dff', status: 'Low'      },
];

const SERVICES = [
  { name: 'API Server',        status: 'online',  uptime: '99.9%', latency: '12ms'  },
  { name: 'Database',          status: 'online',  uptime: '99.7%', latency: '3ms'   },
  { name: 'Cache (Redis)',      status: 'online',  uptime: '100%',  latency: '1ms'   },
  { name: 'File Storage',      status: 'online',  uptime: '99.5%', latency: '45ms'  },
  { name: 'Email Service',     status: 'warning', uptime: '97.2%', latency: '120ms' },
  { name: 'Background Jobs',   status: 'online',  uptime: '99.1%', latency: '—'     },
  { name: 'Search Engine',     status: 'offline', uptime: '89.0%', latency: '—'     },
];

const STATUS_COLOR: Record<string, string> = { online: '#10b981', warning: '#f97316', offline: '#ef4444' };

const SuperAdminHealth: React.FC = () => (
  <div className={styles.page}>
    <div className={styles.header}>
      <h1 className={styles.title}>System Health</h1>
      <p className={styles.subtitle}>Real-time infrastructure monitoring</p>
    </div>

    {/* Overall status */}
    <div className={styles.overallCard}>
      <div className={styles.overallIcon}>✅</div>
      <div>
        <div className={styles.overallTitle}>System Operational</div>
        <div className={styles.overallSub}>All core services are running. Last checked: just now.</div>
      </div>
      <div className={styles.uptimeBadge}>Uptime 99.9%</div>
    </div>

    {/* Resource metrics */}
    <div className={styles.sectionTitle}>Resource Utilization</div>
    <div className={styles.metricsGrid}>
      {METRICS.map(m => (
        <div key={m.label} className={styles.metricCard}>
          <div className={styles.metricTop}>
            <span className={styles.metricLabel}>{m.label}</span>
            <span className={styles.metricStatus} style={{ color: m.color }}>{m.status}</span>
          </div>
          <div className={styles.metricValue} style={{ color: m.color }}>{m.value}{m.unit}</div>
          <div className={styles.progressBg}>
            <div className={styles.progressFill} style={{ width: `${m.value}%`, background: m.color }} />
          </div>
        </div>
      ))}
    </div>

    {/* Services */}
    <div className={styles.sectionTitle}>Services</div>
    <div className={styles.serviceList}>
      {SERVICES.map(s => (
        <div key={s.name} className={styles.serviceRow}>
          <div className={styles.serviceLeft}>
            <span className={styles.serviceDot} style={{ background: STATUS_COLOR[s.status] }} />
            <span className={styles.serviceName}>{s.name}</span>
          </div>
          <span className={styles.serviceStatus} style={{ background: `${STATUS_COLOR[s.status]}15`, color: STATUS_COLOR[s.status] }}>{s.status}</span>
          <span className={styles.serviceMeta}>Uptime {s.uptime}</span>
          <span className={styles.serviceMeta}>Latency {s.latency}</span>
        </div>
      ))}
    </div>
  </div>
);

export default SuperAdminHealth;
