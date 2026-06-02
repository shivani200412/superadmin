import React, { useState } from 'react';
import { Search } from 'lucide-react';
import styles from './SuperAdminAudit.module.scss';

const LOGS = [
  { id:'1',  actor:'superadmin@example.com', action:'login',          target:'System',              level:'info',    time:'11:21 AM, Today',    ip:'192.168.1.1'   },
  { id:'2',  actor:'alice@example.com',       action:'update',         target:'User #1042 role',     level:'warning', time:'10:50 AM, Today',    ip:'10.0.0.5'      },
  { id:'3',  actor:'superadmin@example.com', action:'delete',         target:'Category: Outdated',  level:'error',   time:'10:30 AM, Today',    ip:'192.168.1.1'   },
  { id:'4',  actor:'bob@example.com',         action:'create',         target:'Product: New Item',   level:'success', time:'9:45 AM, Today',     ip:'172.16.0.2'    },
  { id:'5',  actor:'alice@example.com',       action:'login',          target:'System',              level:'info',    time:'9:00 AM, Today',     ip:'10.0.0.5'      },
  { id:'6',  actor:'superadmin@example.com', action:'settings_change',target:'Email SMTP config',   level:'warning', time:'Yesterday, 5:30 PM', ip:'192.168.1.1'   },
  { id:'7',  actor:'carol@example.com',       action:'logout',         target:'System',              level:'info',    time:'Yesterday, 4:15 PM', ip:'10.0.0.9'      },
  { id:'8',  actor:'superadmin@example.com', action:'backup',         target:'Database backup',     level:'success', time:'Yesterday, 2:00 PM', ip:'192.168.1.1'   },
  { id:'9',  actor:'frank@example.com',       action:'failed_login',   target:'System',              level:'error',   time:'Yesterday, 1:10 PM', ip:'203.0.113.1'   },
  { id:'10', actor:'superadmin@example.com', action:'create',         target:'Admin: Eva Chen',     level:'success', time:'2 days ago, 10:00 AM',ip:'192.168.1.1'  },
];

const LEVEL_COLOR: Record<string, string> = { info: '#3b82f6', warning: '#f97316', error: '#ef4444', success: '#10b981' };
const ACTION_ICON: Record<string, string> = { login:'🔑', logout:'🚪', update:'✏️', delete:'🗑️', create:'➕', backup:'💾', settings_change:'⚙️', failed_login:'⚠️' };

const SuperAdminAudit: React.FC = () => {
  const [query, setQuery]   = useState('');
  const [level, setLevel]   = useState('all');

  const list = LOGS.filter(l => {
    const q = l.actor.toLowerCase().includes(query.toLowerCase()) || l.action.includes(query.toLowerCase()) || l.target.toLowerCase().includes(query.toLowerCase());
    const lv = level === 'all' || l.level === level;
    return q && lv;
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Audit Logs</h1>
          <p className={styles.subtitle}>Full trail of all admin actions in the system</p>
        </div>
        <button className={styles.exportBtn}>Export CSV</button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon} />
          <input className={styles.search} placeholder="Search logs..." value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <select className={styles.select} value={level} onChange={e => setLevel(e.target.value)}>
          <option value="all">All Levels</option>
          <option value="info">Info</option>
          <option value="warning">Warning</option>
          <option value="error">Error</option>
          <option value="success">Success</option>
        </select>
      </div>

      <div className={styles.logList}>
        {list.map(log => (
          <div key={log.id} className={styles.logRow}>
            <div className={styles.logIcon}>{ACTION_ICON[log.action] ?? '📌'}</div>
            <div className={styles.logBody}>
              <div className={styles.logTop}>
                <span className={styles.logActor}>{log.actor}</span>
                <span className={styles.logAction}>{log.action.replace('_', ' ')}</span>
                <span className={styles.logTarget}>{log.target}</span>
              </div>
              <div className={styles.logMeta}>
                <span className={styles.logTime}>{log.time}</span>
                <span className={styles.logIp}>IP: {log.ip}</span>
              </div>
            </div>
            <span className={styles.levelBadge} style={{ background: `${LEVEL_COLOR[log.level]}15`, color: LEVEL_COLOR[log.level] }}>
              {log.level}
            </span>
          </div>
        ))}
        {list.length === 0 && <div className={styles.empty}>No logs found.</div>}
      </div>
    </div>
  );
};

export default SuperAdminAudit;
