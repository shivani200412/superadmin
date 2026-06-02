import React, { useState } from 'react';
import { Search, UserPlus, MoreVertical, ShieldCheck, Mail, Clock } from 'lucide-react';
import styles from './SuperAdminAdmins.module.scss';

const ADMINS = [
  { id: '1', name: 'Alice Johnson',  email: 'alice@example.com',   status: 'active',   permissions: ['users','settings','reports'], lastLogin: '2 hours ago',  avatar: 'AJ', joined: 'Feb 3, 2024'  },
  { id: '2', name: 'Bob Martinez',   email: 'bob@example.com',     status: 'active',   permissions: ['users','reports'],             lastLogin: '1 day ago',    avatar: 'BM', joined: 'Feb 15, 2024' },
  { id: '3', name: 'Carol White',    email: 'carol@example.com',   status: 'inactive', permissions: ['reports'],                     lastLogin: '5 days ago',   avatar: 'CW', joined: 'Mar 1, 2024'  },
  { id: '4', name: 'David Lee',      email: 'david@example.com',   status: 'active',   permissions: ['users','settings'],            lastLogin: '3 hours ago',  avatar: 'DL', joined: 'Mar 10, 2024' },
  { id: '5', name: 'Eva Chen',       email: 'eva@example.com',     status: 'active',   permissions: ['users','settings','reports'],  lastLogin: '30 mins ago',  avatar: 'EC', joined: 'Apr 5, 2024'  },
  { id: '6', name: 'Frank Adams',    email: 'frank@example.com',   status: 'inactive', permissions: ['reports'],                     lastLogin: '10 days ago',  avatar: 'FA', joined: 'Apr 20, 2024' },
];

const STATUS_COLOR: Record<string, string> = { active: '#10b981', inactive: '#f59e0b' };

const SuperAdminAdmins: React.FC = () => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const filtered = ADMINS.filter(a => {
    const q = a.name.toLowerCase().includes(query.toLowerCase()) || a.email.toLowerCase().includes(query.toLowerCase());
    const s = filter === 'all' || a.status === filter;
    return q && s;
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Admins</h1>
          <p className={styles.subtitle}>{ADMINS.length} administrators with elevated access</p>
        </div>
        <button className={styles.addBtn}><UserPlus size={15} /> Add Admin</button>
      </div>

      {/* Summary cards */}
      <div className={styles.summaryGrid}>
        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon} style={{ background: '#eff6ff', color: '#3b82f6' }}><ShieldCheck size={20} /></div>
          <div><div className={styles.summaryVal}>{ADMINS.length}</div><div className={styles.summaryLabel}>Total Admins</div></div>
        </div>
        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon} style={{ background: '#ecfdf5', color: '#10b981' }}><ShieldCheck size={20} /></div>
          <div><div className={styles.summaryVal}>{ADMINS.filter(a => a.status === 'active').length}</div><div className={styles.summaryLabel}>Active</div></div>
        </div>
        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon} style={{ background: '#fffbeb', color: '#f59e0b' }}><ShieldCheck size={20} /></div>
          <div><div className={styles.summaryVal}>{ADMINS.filter(a => a.status === 'inactive').length}</div><div className={styles.summaryLabel}>Inactive</div></div>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon} />
          <input className={styles.search} placeholder="Search admins..." value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <div className={styles.filters}>
          {(['all', 'active', 'inactive'] as const).map(f => (
            <button key={f} className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th>Admin</th><th>Permissions</th><th>Status</th><th>Last Login</th><th>Joined</th><th></th></tr></thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id}>
                <td>
                  <div className={styles.userCell}>
                    <div className={styles.avatar}>{a.avatar}</div>
                    <div>
                      <div className={styles.userName}>{a.name}</div>
                      <div className={styles.userEmail}><Mail size={11} /> {a.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className={styles.permTags}>
                    {a.permissions.map(p => <span key={p} className={styles.permTag}>{p}</span>)}
                  </div>
                </td>
                <td>
                  <span className={styles.statusBadge} style={{ background: `${STATUS_COLOR[a.status]}15`, color: STATUS_COLOR[a.status] }}>
                    <span className={styles.dot} style={{ background: STATUS_COLOR[a.status] }} />{a.status}
                  </span>
                </td>
                <td><div className={styles.dimRow}><Clock size={12} /> {a.lastLogin}</div></td>
                <td className={styles.dim}>{a.joined}</td>
                <td><button className={styles.moreBtn}><MoreVertical size={14} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className={styles.empty}>No admins found.</div>}
      </div>
    </div>
  );
};

export default SuperAdminAdmins;
