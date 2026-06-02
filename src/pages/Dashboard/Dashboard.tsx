import React from 'react';
import Card from '../../components/common/Card';
import styles from './Dashboard.module.scss';

const stats = [
  { label: 'Total Users', value: '3,842', change: '+12.4%', icon: '👥', color: '#6c63ff', trend: 'up' },
  { label: 'Total Salons', value: '284', change: '+8.7%', icon: '🏠', color: '#00d4aa', trend: 'up' },
  { label: 'Active Subscriptions', value: '217', change: '+15.2%', icon: '⚡', color: '#ffb703', trend: 'up' },
  { label: 'Total Revenue', value: '₹1.87Cr', change: '+22.8%', icon: '💰', color: '#ff4d6d', trend: 'up' },
];

const chartData = [
  { m: 'Nov', v: 45 }, { m: 'Dec', v: 52 }, { m: 'Jan', v: 48 }, 
  { m: 'Feb', v: 65 }, { m: 'Mar', v: 82 }, { m: 'Apr', v: 95 }
];

const Dashboard: React.FC = () => {
  return (
    <div className="page-enter">
      <div className={styles.header}>
        <h2 className={styles.title}>Dashboard</h2>
        <p className={styles.subtitle}>Welcome back, Maya. Here's what's happening today.</p>
      </div>

      <div className={styles.grid4}>
        {stats.map((stat, i) => (
          <Card key={i} className={styles.statCard}>
            <div className={styles.statTop}>
              <span className={styles.statLabel}>{stat.label}</span>
              <div className={styles.statIcon} style={{ background: `${stat.color}1a`, color: stat.color }}>{stat.icon}</div>
            </div>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={`${styles.statChange} ${styles[stat.trend]}`}>
              ▲ {stat.change} <span className={styles.trendText}>this month</span>
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.grid2}>
        <Card className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <h3>Revenue Overview</h3>
            <span className={styles.timeTag}>Last 6 months</span>
          </div>
          <div className={styles.chartArea}>
            {chartData.map((d, i) => (
              <div key={i} className={styles.barGroup}>
                <div 
                  className={styles.bar} 
                  style={{ height: `${d.v}%` }} 
                  data-value={`₹${(d.v/10).toFixed(1)}L`}
                />
                <span className={styles.barLabel}>{d.m}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className={styles.donutCard}>
          <h3>Salon Status</h3>
          <div className={styles.donutWrapper}>
            <svg width="120" height="120" className={styles.donutSvg}>
              <circle cx="60" cy="60" r="50" fill="transparent" stroke="var(--surface3)" strokeWidth="12" />
              <circle 
                cx="60" cy="60" r="50" fill="transparent" 
                stroke="#00d4aa" strokeWidth="12" 
                strokeDasharray="238.7 314" strokeLinecap="round" 
              />
              <text x="60" y="65" textAnchor="middle" fill="white" fontWeight="800" fontSize="16" transform="rotate(90 60 60)">284</text>
            </svg>
            <div className={styles.legend}>
              <div className={styles.legendItem}><div className={styles.dot} style={{ background: '#00d4aa' }} /> Active (76%)</div>
              <div className={styles.legendItem}><div className={styles.dot} style={{ background: '#ffb703' }} /> Pending (15%)</div>
              <div className={styles.legendItem}><div className={styles.dot} style={{ background: '#ff4d6d' }} /> Other (9%)</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
