import React, { useState, useMemo } from 'react';
import { mockLogs } from '../../data/mockData';
import type { SystemLog } from '../../types';
import {
  Search, Download, ChevronLeft, ChevronRight, X,
  Calendar, Filter, FileText, Shield, Activity, AlertCircle,
} from 'lucide-react';
import styles from './SystemLogs.module.scss';

// ─── Helpers ─────────────────────────────────────────────────────────────────

const ACTION_LABELS: Record<string, string> = {
  login: 'Login', logout: 'Logout', approve: 'Approve', reject: 'Reject',
  ban: 'Ban', feature_toggle: 'Feature Toggle', create: 'Create',
  update: 'Update', delete: 'Delete',
};

const ACTION_CLASS: Record<string, string> = {
  login: 'actionLogin', logout: 'actionLogout', approve: 'actionApprove',
  reject: 'actionReject', ban: 'actionBan', feature_toggle: 'actionFeatureToggle',
  create: 'actionCreate', update: 'actionUpdate', delete: 'actionDelete',
};

const LEVEL_CLASS: Record<string, string> = {
  info: 'levelInfo', success: 'levelSuccess', warning: 'levelWarning', error: 'levelError',
};

function actorRole(actor: string) {
  if (actor === 'Maya Patel') return 'Super Admin';
  if (['Aria Sharma', 'Sam Wu', 'Priya Nair'].includes(actor)) return 'Admin';
  return 'Staff';
}

function getRoleClass(actor: string) {
  const role = actorRole(actor);
  if (role === 'Super Admin') return styles.roleSuperAdmin;
  if (role === 'Admin') return styles.roleAdmin;
  return styles.roleStaff;
}

function getAvatarClass(name: string) {
  return styles[`avatarGrad${name.charCodeAt(0) % 8}`] ?? styles.avatarGrad0;
}

const ROWS_PER_PAGE = 6;

// ─── Log Detail Modal ─────────────────────────────────────────────────────────

const LogDetailModal: React.FC<{ log: SystemLog; onClose: () => void }> = ({ log, onClose }) => (
  <div className={styles.modalOverlay} onClick={onClose}>
    <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
      <div className={styles.modalHeader}>
        <div className={styles.modalTitle}>
          <div className={styles.modalIcon}><FileText size={16} /></div>
          <div>
            <h3>Log Details</h3>
            <span>Event #{log.id}</span>
          </div>
        </div>
        <button className={styles.modalClose} onClick={onClose}><X size={15} /></button>
      </div>

      <div className={styles.modalBody}>
        <div className={styles.modalBadges}>
          <span className={`${styles.actionBadge} ${styles[ACTION_CLASS[log.action] ?? 'actionCreate']}`}>
            <span className={styles.dot} />
            {ACTION_LABELS[log.action] ?? log.action}
          </span>
          <span className={`${styles.levelBadge} ${styles[LEVEL_CLASS[log.level] ?? 'levelInfo']}`}>
            {log.level.toUpperCase()}
          </span>
        </div>

        <div className={styles.modalGrid}>
          {[
            { label: 'Actor',      value: log.actor },
            { label: 'Target',     value: log.target },
            { label: 'IP Address', value: log.ip,   mono: true },
            { label: 'Timestamp',  value: new Date(log.timestamp).toLocaleString() },
          ].map(({ label, value, mono }) => (
            <div key={label} className={styles.modalField}>
              <p>{label}</p>
              <span className={mono ? styles.mono : undefined}>{value}</span>
            </div>
          ))}
        </div>

        <div className={styles.modalDetails}>
          <p>Details</p>
          <span>{log.details}</span>
        </div>
      </div>
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

const SystemLogs: React.FC = () => {
  const [filter,   setFilter]   = useState('all');
  const [search,   setSearch]   = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo,   setDateTo]   = useState('');
  const [page,     setPage]     = useState(1);
  const [selectedLog, setSelectedLog] = useState<SystemLog | null>(null);
  const [tooltipId,   setTooltipId]   = useState<string | null>(null);

  const filtered = useMemo(() => mockLogs.filter(l => {
    if (filter !== 'all' && l.action !== filter) return false;
    const q = search.toLowerCase();
    if (q && !l.actor.toLowerCase().includes(q) && !l.action.toLowerCase().includes(q) && !l.target.toLowerCase().includes(q)) return false;
    if (dateFrom && new Date(l.timestamp) < new Date(dateFrom)) return false;
    if (dateTo   && new Date(l.timestamp) > new Date(dateTo + 'T23:59:59Z')) return false;
    return true;
  }), [filter, search, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE));
  const paginated  = filtered.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE);

  const handleExport = () => {
    const csv = [
      'ID,Actor,Action,Target,IP,Level,Timestamp,Details',
      ...filtered.map(l =>
        `${l.id},"${l.actor}",${l.action},"${l.target}",${l.ip},${l.level},${l.timestamp},"${l.details}"`
      ),
    ].join('\n');
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })),
      download: 'system-logs.csv',
    });
    a.click();
  };

  const hasFilters  = filter !== 'all' || search || dateFrom || dateTo;
  const resetFilters = () => { setFilter('all'); setSearch(''); setDateFrom(''); setDateTo(''); setPage(1); };

  const STATS = [
    { label: 'Total Events',    value: mockLogs.length,                                                          icon: <Activity size={15} />,    cls: styles.statIndigo },
    { label: 'Security Events', value: mockLogs.filter(l => ['login','logout','ban'].includes(l.action)).length, icon: <Shield size={15} />,      cls: styles.statAmber  },
    { label: 'Approvals',       value: mockLogs.filter(l => l.action === 'approve').length,                      icon: <FileText size={15} />,    cls: styles.statGreen  },
    { label: 'Errors',          value: mockLogs.filter(l => l.level === 'error').length,                         icon: <AlertCircle size={15} />, cls: styles.statRed    },
  ];

  return (
    <div className="page-enter">
      <div className={styles.container}>

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>System Logs</h1>
            <p className={styles.pageSubtitle}>Audit trail of all administrative actions</p>
          </div>
          <button className={styles.exportBtn} onClick={handleExport}>
            <Download size={14} /> Export Logs
          </button>
        </div>

        {/* ── Stats ───────────────────────────────────────────────────────── */}
        <div className={styles.statsGrid}>
          {STATS.map(({ label, value, icon, cls }) => (
            <div key={label} className={`${styles.statCard} ${cls}`}>
              <div className={styles.statTop}>
                <span className={styles.statLabel}>{label}</span>
                <div className={styles.statIcon}>{icon}</div>
              </div>
              <p className={styles.statValue}>{value}</p>
            </div>
          ))}
        </div>

        {/* ── Filters ─────────────────────────────────────────────────────── */}
        <div className={styles.filterRow}>
          <div className={`${styles.inputWrap} ${styles.searchWrap}`}>
            <Search size={14} className={styles.inputIcon} />
            <input
              type="text"
              placeholder="Search user, action, target…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className={styles.filterInput}
            />
          </div>

          <div className={styles.inputWrap}>
            <Filter size={14} className={styles.inputIcon} />
            <select
              value={filter}
              onChange={e => { setFilter(e.target.value); setPage(1); }}
              className={`${styles.filterInput} ${styles.filterSelect}`}
            >
              <option value="all">All Actions</option>
              <option value="login">Login</option>
              <option value="logout">Logout</option>
              <option value="approve">Approve</option>
              <option value="reject">Reject</option>
              <option value="ban">Ban</option>
              <option value="feature_toggle">Feature Toggle</option>
              <option value="create">Create</option>
              <option value="update">Update</option>
              <option value="delete">Delete</option>
            </select>
          </div>

          <div className={styles.inputWrap}>
            <Calendar size={14} className={styles.inputIcon} />
            <input
              type="date"
              value={dateFrom}
              onChange={e => { setDateFrom(e.target.value); setPage(1); }}
              className={`${styles.filterInput} ${styles.dateInput}`}
            />
          </div>

          <div className={styles.inputWrap}>
            <Calendar size={14} className={styles.inputIcon} />
            <input
              type="date"
              value={dateTo}
              onChange={e => { setDateTo(e.target.value); setPage(1); }}
              className={`${styles.filterInput} ${styles.dateInput}`}
            />
          </div>

          {hasFilters && (
            <button className={styles.clearBtn} onClick={resetFilters}>
              <X size={12} /> Clear
            </button>
          )}

          <div className={styles.eventCount}>
            <strong>{filtered.length}</strong> event{filtered.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* ── Table Card ──────────────────────────────────────────────────── */}
        <div className={styles.tableCard}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.tableHeadRow}>
                  {['User', 'Action', 'Target', 'IP Address', 'Time'].map(col => (
                    <th key={col} className={styles.th}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={5} className={styles.emptyState}>No logs match the current filters.</td>
                  </tr>
                ) : paginated.map((log, idx) => {
                  const initials = log.actor.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
                  const role     = actorRole(log.actor);
                  return (
                    <tr
                      key={log.id}
                      className={`${styles.tableRow} ${idx % 2 !== 0 ? styles.rowOdd : ''}`}
                      onClick={() => setSelectedLog(log)}
                    >
                      {/* User */}
                      <td className={styles.td}>
                        <div className={styles.userCell}>
                          <div
                            className={styles.avatarWrap}
                            onMouseEnter={() => setTooltipId(log.id)}
                            onMouseLeave={() => setTooltipId(null)}
                          >
                            <div className={`${styles.avatar} ${getAvatarClass(log.actor)}`}>
                              {initials}
                            </div>
                            {tooltipId === log.id && (
                              <div className={styles.tooltip}>
                                <p className={styles.tooltipName}>{log.actor}</p>
                                <p className={styles.tooltipRole}>{role}</p>
                                <p className={styles.tooltipIp}>{log.ip}</p>
                              </div>
                            )}
                          </div>
                          <div>
                            <p className={styles.userName}>{log.actor}</p>
                            <span className={`${styles.roleBadge} ${getRoleClass(log.actor)}`}>{role}</span>
                          </div>
                        </div>
                      </td>

                      {/* Action */}
                      <td className={styles.td}>
                        <span className={`${styles.actionBadge} ${styles[ACTION_CLASS[log.action] ?? 'actionCreate']}`}>
                          <span className={styles.dot} />
                          {ACTION_LABELS[log.action] ?? log.action}
                        </span>
                      </td>

                      {/* Target */}
                      <td className={styles.td}>
                        <span className={styles.target}>{log.target}</span>
                      </td>

                      {/* IP */}
                      <td className={styles.td}>
                        <code className={styles.ipCode}>{log.ip}</code>
                      </td>

                      {/* Time */}
                      <td className={styles.td}>
                        <p className={styles.timeMain}>
                          {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className={styles.timeDate}>
                          {new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className={styles.pagination}>
            <p className={styles.paginationInfo}>
              Showing{' '}
              <strong>{filtered.length === 0 ? 0 : (page - 1) * ROWS_PER_PAGE + 1}</strong>
              {' – '}
              <strong>{Math.min(page * ROWS_PER_PAGE, filtered.length)}</strong>
              {' of '}
              <strong>{filtered.length}</strong>
              {' events'}
            </p>
            <div className={styles.pageButtons}>
              <button
                className={styles.pageBtn}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`${styles.pageBtn} ${page === p ? styles.pageBtnActive : ''}`}
                >
                  {p}
                </button>
              ))}
              <button
                className={styles.pageBtn}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

      </div>

      {selectedLog && (
        <LogDetailModal log={selectedLog} onClose={() => setSelectedLog(null)} />
      )}
    </div>
  );
};

export default SystemLogs;
