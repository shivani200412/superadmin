import React, { useState } from 'react';
import { Database, Download, RefreshCw, CheckCircle, Clock } from 'lucide-react';
import styles from './SuperAdminBackup.module.scss';

const HISTORY = [
  { id:'1', type:'Automatic', size:'2.3 GB', status:'success', date:'Today, 2:00 AM'       },
  { id:'2', type:'Manual',    size:'2.1 GB', status:'success', date:'Yesterday, 3:15 PM'   },
  { id:'3', type:'Automatic', size:'2.0 GB', status:'success', date:'May 15, 2024, 2:00 AM'},
  { id:'4', type:'Automatic', size:'1.9 GB', status:'failed',  date:'May 14, 2024, 2:00 AM'},
  { id:'5', type:'Automatic', size:'1.9 GB', status:'success', date:'May 13, 2024, 2:00 AM'},
];

const SuperAdminBackup: React.FC = () => {
  const [running, setRunning] = useState(false);

  const startBackup = () => {
    setRunning(true);
    setTimeout(() => setRunning(false), 3000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Backup</h1>
          <p className={styles.subtitle}>Manage database and file backups</p>
        </div>
      </div>

      {/* Status card */}
      <div className={styles.statusCard}>
        <div className={styles.statusLeft}>
          <div className={styles.statusIcon}><Database size={28} /></div>
          <div>
            <div className={styles.statusTitle}>Last Backup</div>
            <div className={styles.statusTime}>Today, 2:00 AM · 2.3 GB</div>
            <div className={styles.statusOk}><CheckCircle size={14} /> Backup successful</div>
          </div>
        </div>
        <button className={styles.backupBtn} onClick={startBackup} disabled={running}>
          <RefreshCw size={16} className={running ? styles.spin : ''} />
          {running ? 'Backing up...' : 'Backup Now'}
        </button>
      </div>

      {/* Config */}
      <div className={styles.configCard}>
        <h3 className={styles.cardTitle}>Backup Configuration</h3>
        <div className={styles.configGrid}>
          {[
            { label: 'Frequency',   val: 'Daily at 2:00 AM'       },
            { label: 'Retention',   val: '30 days'                 },
            { label: 'Storage',     val: 'Cloud (S3)'              },
            { label: 'Encryption',  val: 'AES-256'                 },
          ].map(c => (
            <div key={c.label} className={styles.configItem}>
              <div className={styles.configLabel}>{c.label}</div>
              <div className={styles.configVal}>{c.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* History */}
      <h3 className={styles.cardTitle}>Backup History</h3>
      <div className={styles.historyList}>
        {HISTORY.map(h => (
          <div key={h.id} className={styles.historyRow}>
            <div className={styles.historyLeft}>
              <span className={`${styles.historyStatus} ${h.status === 'success' ? styles.success : styles.failed}`}>
                {h.status === 'success' ? '✔' : '✖'}
              </span>
              <div>
                <div className={styles.historyType}>{h.type} Backup · {h.size}</div>
                <div className={styles.historyDate}><Clock size={11} /> {h.date}</div>
              </div>
            </div>
            {h.status === 'success' && (
              <button className={styles.dlBtn}><Download size={14} /> Download</button>
            )}
            {h.status === 'failed' && (
              <span className={styles.failedBadge}>Failed</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuperAdminBackup;
