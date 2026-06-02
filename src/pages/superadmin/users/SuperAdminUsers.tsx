import React, { useState } from 'react';
import { Search, UserPlus, MoreVertical, ShieldCheck, User, UserCog } from 'lucide-react';
import styles from './SuperAdminUsers.module.scss';

type Role = 'superadmin' | 'admin' | 'user';

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'active' | 'inactive' | 'banned';
  joined: string;
}

const MOCK_USERS: MockUser[] = [
  { id: '1', name: 'Super Admin',    email: 'superadmin@example.com', role: 'superadmin', status: 'active',   joined: 'Jan 1, 2024'  },
  { id: '2', name: 'Alice Johnson',  email: 'alice@example.com',       role: 'admin',      status: 'active',   joined: 'Feb 3, 2024'  },
  { id: '3', name: 'Bob Martinez',   email: 'bob@example.com',         role: 'admin',      status: 'active',   joined: 'Feb 15, 2024' },
  { id: '4', name: 'Carol White',    email: 'carol@example.com',       role: 'user',       status: 'active',   joined: 'Mar 1, 2024'  },
  { id: '5', name: 'David Lee',      email: 'david@example.com',       role: 'user',       status: 'inactive', joined: 'Mar 10, 2024' },
  { id: '6', name: 'Eva Chen',       email: 'eva@example.com',         role: 'user',       status: 'active',   joined: 'Apr 5, 2024'  },
  { id: '7', name: 'Frank Adams',    email: 'frank@example.com',       role: 'admin',      status: 'active',   joined: 'Apr 20, 2024' },
  { id: '8', name: 'Grace Kim',      email: 'grace@example.com',       role: 'user',       status: 'banned',   joined: 'May 1, 2024'  },
];

const ROLE_ICON: Record<Role, React.ReactNode> = {
  superadmin: <ShieldCheck size={13} />,
  admin:      <UserCog size={13} />,
  user:       <User size={13} />,
};

const ROLE_COLOR: Record<Role, string> = {
  superadmin: '#7c4dff',
  admin:      '#3b82f6',
  user:       '#64748b',
};

const STATUS_COLOR: Record<string, string> = {
  active:   '#10b981',
  inactive: '#f59e0b',
  banned:   '#ef4444',
};

const SuperAdminUsers: React.FC = () => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | Role>('all');

  const filtered = MOCK_USERS.filter(u => {
    const matchQ = u.name.toLowerCase().includes(query.toLowerCase()) ||
                   u.email.toLowerCase().includes(query.toLowerCase());
    const matchR = filter === 'all' || u.role === filter;
    return matchQ && matchR;
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Users</h1>
          <p className={styles.subtitle}>Manage all users across the platform</p>
        </div>
        <button className={styles.addBtn}>
          <UserPlus size={16} /> Add New User
        </button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input
            className={styles.search}
            placeholder="Search users..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <div className={styles.filters}>
          {(['all', 'superadmin', 'admin', 'user'] as const).map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td>
                  <div className={styles.userCell}>
                    <div className={styles.avatar} style={{ background: `${ROLE_COLOR[u.role]}22`, color: ROLE_COLOR[u.role] }}>
                      {u.name[0]}
                    </div>
                    <div>
                      <div className={styles.userName}>{u.name}</div>
                      <div className={styles.userEmail}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={styles.roleBadge} style={{ background: `${ROLE_COLOR[u.role]}15`, color: ROLE_COLOR[u.role] }}>
                    {ROLE_ICON[u.role]}
                    {u.role}
                  </span>
                </td>
                <td>
                  <span className={styles.statusBadge} style={{ background: `${STATUS_COLOR[u.status]}15`, color: STATUS_COLOR[u.status] }}>
                    <span className={styles.statusDot} style={{ background: STATUS_COLOR[u.status] }} />
                    {u.status}
                  </span>
                </td>
                <td className={styles.dimCell}>{u.joined}</td>
                <td>
                  <button className={styles.moreBtn} aria-label="More options">
                    <MoreVertical size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className={styles.empty}>No users found.</div>
        )}
      </div>
    </div>
  );
};

export default SuperAdminUsers;
