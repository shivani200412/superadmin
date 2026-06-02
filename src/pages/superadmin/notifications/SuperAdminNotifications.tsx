import React, { useState } from 'react';
import { Bell, Check, Trash2 } from 'lucide-react';
import styles from './SuperAdminNotifications.module.scss';

const NOTIFS = [
  { id:'1', title:'New admin registered',       body:'alice.new@example.com was granted admin access.', time:'2 min ago',   read:false, type:'admin'  },
  { id:'2', title:'System backup completed',    body:'Daily backup finished successfully (2.3GB).',      time:'1 hour ago',  read:false, type:'system' },
  { id:'3', title:'High ticket volume alert',   body:'15 tickets opened in the last hour.',              time:'2 hours ago', read:false, type:'alert'  },
  { id:'4', title:'Storage warning',            body:'Storage usage reached 65%. Consider cleanup.',     time:'5 hours ago', read:true,  type:'warning'},
  { id:'5', title:'New user milestone',         body:'Platform reached 12,000 registered users!',       time:'1 day ago',   read:true,  type:'info'   },
  { id:'6', title:'Failed login attempts',      body:'5 failed login attempts detected from 203.0.x.x.',time:'2 days ago',  read:true,  type:'alert'  },
  { id:'7', title:'Monthly report ready',       body:'May 2024 analytics report is now available.',     time:'3 days ago',  read:true,  type:'info'   },
];

const TYPE_COLOR: Record<string, string> = { admin: '#7c4dff', system: '#3b82f6', alert: '#ef4444', warning: '#f97316', info: '#10b981' };
const TYPE_ICON:  Record<string, string> = { admin: '👤', system: '⚙️', alert: '🚨', warning: '⚠️', info: 'ℹ️' };

const SuperAdminNotifications: React.FC = () => {
  const [notifs, setNotifs] = useState(NOTIFS);
  const unread = notifs.filter(n => !n.read).length;

  const markAll = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
  const markOne = (id: string) => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  const remove  = (id: string) => setNotifs(n => n.filter(x => x.id !== id));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>Notifications</h1>
          {unread > 0 && <span className={styles.unreadBadge}>{unread} unread</span>}
        </div>
        <button className={styles.markAllBtn} onClick={markAll} disabled={unread === 0}>
          <Check size={14} /> Mark all read
        </button>
      </div>

      <div className={styles.list}>
        {notifs.map(n => (
          <div key={n.id} className={`${styles.notifCard} ${!n.read ? styles.unread : ''}`}>
            <div className={styles.notifIcon} style={{ background: `${TYPE_COLOR[n.type]}15`, color: TYPE_COLOR[n.type] }}>
              {TYPE_ICON[n.type]}
            </div>
            <div className={styles.notifBody}>
              <div className={styles.notifTitle}>{n.title}</div>
              <div className={styles.notifDesc}>{n.body}</div>
              <div className={styles.notifTime}>{n.time}</div>
            </div>
            <div className={styles.notifActions}>
              {!n.read && (
                <button className={styles.readBtn} onClick={() => markOne(n.id)} title="Mark read">
                  <Check size={14} />
                </button>
              )}
              <button className={styles.delBtn} onClick={() => remove(n.id)} title="Delete">
                <Trash2 size={14} />
              </button>
            </div>
            {!n.read && <div className={styles.unreadDot} style={{ background: TYPE_COLOR[n.type] }} />}
          </div>
        ))}
        {notifs.length === 0 && (
          <div className={styles.empty}><Bell size={32} /> <span>No notifications</span></div>
        )}
      </div>
    </div>
  );
};

export default SuperAdminNotifications;
