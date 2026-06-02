import React from 'react';
import { Download, BarChart2, Users, Package, ShieldCheck } from 'lucide-react';
import styles from './SuperAdminReports.module.scss';

const REPORTS = [
  { id:'1', name:'User Growth Report',      icon:<Users size={20}/>,       period:'May 2024', size:'1.2 MB', color:'#3b82f6', generated:'May 16, 2024' },
  { id:'2', name:'Admin Activity Report',   icon:<ShieldCheck size={20}/>, period:'May 2024', size:'0.8 MB', color:'#7c4dff', generated:'May 16, 2024' },
  { id:'3', name:'Product Sales Report',    icon:<Package size={20}/>,     period:'May 2024', size:'2.1 MB', color:'#f97316', generated:'May 16, 2024' },
  { id:'4', name:'System Performance',      icon:<BarChart2 size={20}/>,   period:'May 2024', size:'0.5 MB', color:'#10b981', generated:'May 16, 2024' },
  { id:'5', name:'User Growth Report',      icon:<Users size={20}/>,       period:'Apr 2024', size:'1.1 MB', color:'#3b82f6', generated:'Apr 30, 2024' },
  { id:'6', name:'Product Sales Report',    icon:<Package size={20}/>,     period:'Apr 2024', size:'1.9 MB', color:'#f97316', generated:'Apr 30, 2024' },
];

const STATS = [
  { label:'Total Reports',   val:'24',  color:'#7c4dff' },
  { label:'This Month',      val:'6',   color:'#3b82f6' },
  { label:'Total Size',      val:'18MB',color:'#10b981' },
  { label:'Last Generated',  val:'Today', color:'#f97316' },
];

const SuperAdminReports: React.FC = () => (
  <div className={styles.page}>
    <div className={styles.header}>
      <div>
        <h1 className={styles.title}>Reports</h1>
        <p className={styles.subtitle}>Download and manage system analytics reports</p>
      </div>
      <button className={styles.genBtn}><BarChart2 size={15} /> Generate Report</button>
    </div>

    <div className={styles.statsRow}>
      {STATS.map(s => (
        <div key={s.label} className={styles.statCard}>
          <div className={styles.statVal} style={{ color: s.color }}>{s.val}</div>
          <div className={styles.statLabel}>{s.label}</div>
        </div>
      ))}
    </div>

    <div className={styles.sectionTitle}>Available Reports</div>
    <div className={styles.reportGrid}>
      {REPORTS.map(r => (
        <div key={r.id} className={styles.reportCard}>
          <div className={styles.reportIcon} style={{ background: `${r.color}15`, color: r.color }}>{r.icon}</div>
          <div className={styles.reportInfo}>
            <div className={styles.reportName}>{r.name}</div>
            <div className={styles.reportMeta}>{r.period} · {r.size} · Generated {r.generated}</div>
          </div>
          <button className={styles.dlBtn}><Download size={15} /></button>
        </div>
      ))}
    </div>
  </div>
);

export default SuperAdminReports;
