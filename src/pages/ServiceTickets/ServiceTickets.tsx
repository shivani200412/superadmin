import React, { useState } from 'react';
import { mockTickets, mockSupportStaff } from '../../data/mockData';
import type { ServiceTicket, TicketStatus } from '../../types';
import { Ticket, Users, CheckCircle, Clock, AlertTriangle, X, ChevronDown, User } from 'lucide-react';
import styles from './ServiceTickets.module.scss';

// ─── Helpers ─────────────────────────────────────────────────────────────────

const STATUS_LABELS: Record<TicketStatus, string> = {
  pending:     'Pending',
  in_progress: 'In Progress',
  resolved:    'Resolved',
};

const STATUS_CLASS: Record<TicketStatus, string> = {
  pending:     'statusPending',
  in_progress: 'statusInProgress',
  resolved:    'statusResolved',
};

const PRIORITY_CLASS: Record<string, string> = {
  high:   'priorityHigh',
  medium: 'priorityMedium',
  low:    'priorityLow',
};

// ─── Assign Modal ─────────────────────────────────────────────────────────────

interface AssignModalProps {
  ticket: ServiceTicket;
  onClose: () => void;
  onAssign: (ticketId: string, staffName: string) => void;
}

const AssignModal: React.FC<AssignModalProps> = ({ ticket, onClose, onAssign }) => {
  const [selected, setSelected] = useState<string>(ticket.assignedStaff ?? '');

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>
            <div className={styles.modalIcon}><Users size={16} /></div>
            <div>
              <h3>Assign Ticket</h3>
              <span>#{ticket.id} · {ticket.salonName}</span>
            </div>
          </div>
          <button className={styles.modalClose} onClick={onClose}><X size={15} /></button>
        </div>

        <div className={styles.modalBody}>
          <p className={styles.issuePreview}>{ticket.issue}</p>

          <p className={styles.assignLabel}>Select Support Staff</p>
          <div className={styles.staffList}>
            {mockSupportStaff.map(staff => (
              <button
                key={staff.id}
                className={`${styles.staffOption} ${selected === staff.name ? styles.staffSelected : ''}`}
                onClick={() => setSelected(staff.name)}
              >
                <div className={styles.staffAvatar}>{staff.avatar}</div>
                <div className={styles.staffMeta}>
                  <p className={styles.staffName}>{staff.name}</p>
                  <p className={styles.staffSpec}>{staff.specialization}</p>
                </div>
                <span className={`${styles.staffStatus} ${staff.status === 'active' ? styles.staffActive : styles.staffBusy}`}>
                  {staff.status === 'active' ? 'Available' : 'Busy'}
                </span>
                {selected === staff.name && (
                  <div className={styles.checkmark}><CheckCircle size={16} /></div>
                )}
              </button>
            ))}
          </div>

          <div className={styles.modalFooter}>
            <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button
              className={styles.assignBtn}
              disabled={!selected}
              onClick={() => { onAssign(ticket.id, selected); onClose(); }}
            >
              Assign Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Detail Modal ─────────────────────────────────────────────────────────────

interface DetailModalProps {
  ticket: ServiceTicket;
  onClose: () => void;
  onResolve: (id: string) => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ ticket, onClose, onResolve }) => (
  <div className={styles.modalOverlay} onClick={onClose}>
    <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
      <div className={styles.modalHeader}>
        <div className={styles.modalTitle}>
          <div className={styles.modalIcon}><Ticket size={16} /></div>
          <div>
            <h3>{ticket.salonName}</h3>
            <span>#{ticket.id}</span>
          </div>
        </div>
        <button className={styles.modalClose} onClick={onClose}><X size={15} /></button>
      </div>

      <div className={styles.modalBody}>
        <div className={styles.detailBadges}>
          <span className={`${styles.statusBadge} ${styles[STATUS_CLASS[ticket.status]]}`}>
            <span className={styles.dot} />
            {STATUS_LABELS[ticket.status]}
          </span>
          <span className={`${styles.priorityBadge} ${styles[PRIORITY_CLASS[ticket.priority]]}`}>
            {ticket.priority.toUpperCase()} PRIORITY
          </span>
        </div>

        <div className={styles.detailSection}>
          <p className={styles.fieldLabel}>Issue</p>
          <p className={styles.fieldValue}>{ticket.issue}</p>
        </div>

        <div className={styles.detailSection}>
          <p className={styles.fieldLabel}>Description</p>
          <p className={`${styles.fieldValue} ${styles.fieldDescription}`}>{ticket.description}</p>
        </div>

        <div className={styles.detailGrid}>
          <div className={styles.detailField}>
            <p className={styles.fieldLabel}>Assigned Staff</p>
            <p className={styles.fieldValue}>{ticket.assignedStaff ?? 'Unassigned'}</p>
          </div>
          <div className={styles.detailField}>
            <p className={styles.fieldLabel}>Created</p>
            <p className={styles.fieldValue}>{new Date(ticket.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {ticket.status !== 'resolved' && (
          <div className={styles.modalFooter}>
            <button className={styles.cancelBtn} onClick={onClose}>Close</button>
            <button className={styles.resolveBtn} onClick={() => { onResolve(ticket.id); onClose(); }}>
              <CheckCircle size={14} /> Mark Resolved
            </button>
          </div>
        )}
      </div>
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────

const ServiceTickets: React.FC = () => {
  const [tickets, setTickets]     = useState<ServiceTicket[]>(mockTickets);
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'all'>('all');
  const [assignModal, setAssignModal]   = useState<ServiceTicket | null>(null);
  const [detailModal, setDetailModal]   = useState<ServiceTicket | null>(null);
  const [showFilter, setShowFilter]     = useState(false);

  const filtered = statusFilter === 'all' ? tickets : tickets.filter(t => t.status === statusFilter);

  const handleAssign = (ticketId: string, staffName: string) => {
    setTickets(prev => prev.map(t =>
      t.id === ticketId ? { ...t, assignedStaff: staffName, status: 'in_progress' } : t
    ));
  };

  const handleResolve = (ticketId: string) => {
    setTickets(prev => prev.map(t =>
      t.id === ticketId ? { ...t, status: 'resolved', updatedAt: new Date().toISOString() } : t
    ));
  };

  const counts = {
    all:         tickets.length,
    pending:     tickets.filter(t => t.status === 'pending').length,
    in_progress: tickets.filter(t => t.status === 'in_progress').length,
    resolved:    tickets.filter(t => t.status === 'resolved').length,
  };

  const STATS = [
    { label: 'Total Tickets',   value: counts.all,         icon: <Ticket size={15} />,        cls: styles.statViolet  },
    { label: 'Pending',         value: counts.pending,     icon: <AlertTriangle size={15} />,  cls: styles.statAmber   },
    { label: 'In Progress',     value: counts.in_progress, icon: <Clock size={15} />,          cls: styles.statTeal    },
    { label: 'Resolved',        value: counts.resolved,    icon: <CheckCircle size={15} />,    cls: styles.statGreen   },
  ];

  return (
    <div className="page-enter">
      <div className={styles.container}>

        {/* Header */}
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>Service Tickets</h1>
            <p className={styles.pageSubtitle}>Manage and resolve support requests from salons</p>
          </div>
          <div className={styles.headerActions}>
            <div className={styles.filterDropdown}>
              <button
                className={styles.filterToggle}
                onClick={() => setShowFilter(f => !f)}
              >
                <span>{statusFilter === 'all' ? 'All Status' : STATUS_LABELS[statusFilter as TicketStatus]}</span>
                <ChevronDown size={14} />
              </button>
              {showFilter && (
                <div className={styles.dropdownMenu}>
                  {(['all', 'pending', 'in_progress', 'resolved'] as const).map(s => (
                    <button
                      key={s}
                      className={`${styles.dropdownItem} ${statusFilter === s ? styles.dropdownActive : ''}`}
                      onClick={() => { setStatusFilter(s); setShowFilter(false); }}
                    >
                      {s === 'all' ? 'All Status' : STATUS_LABELS[s as TicketStatus]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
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

        {/* Two-column layout: Tickets + Staff */}
        <div className={styles.mainGrid}>

          {/* Tickets Table */}
          <div className={styles.tableCard}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Ticket Queue</h2>
              <span className={styles.cardCount}>{filtered.length} ticket{filtered.length !== 1 ? 's' : ''}</span>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr className={styles.tableHeadRow}>
                    {['Ticket', 'Salon', 'Issue', 'Status', 'Actions'].map(col => (
                      <th key={col} className={styles.th}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((ticket, idx) => (
                    <tr key={ticket.id} className={`${styles.tableRow} ${idx % 2 !== 0 ? styles.rowOdd : ''}`}>
                      <td className={styles.td}>
                        <div>
                          <p className={styles.ticketId}>#{ticket.id}</p>
                          <span className={`${styles.priorityBadge} ${styles[PRIORITY_CLASS[ticket.priority]]}`}>
                            {ticket.priority}
                          </span>
                        </div>
                      </td>
                      <td className={styles.td}>
                        <div className={styles.salonCell}>
                          <div className={styles.salonIcon}>{ticket.salonName[0]}</div>
                          <span className={styles.salonName}>{ticket.salonName}</span>
                        </div>
                      </td>
                      <td className={styles.td}>
                        <p className={styles.issueText}>{ticket.issue}</p>
                        <p className={styles.assignedTo}>
                          {ticket.assignedStaff
                            ? <><User size={10} /> {ticket.assignedStaff}</>
                            : <span className={styles.unassigned}>Unassigned</span>
                          }
                        </p>
                      </td>
                      <td className={styles.td}>
                        <span className={`${styles.statusBadge} ${styles[STATUS_CLASS[ticket.status]]}`}>
                          <span className={styles.dot} />
                          {STATUS_LABELS[ticket.status]}
                        </span>
                      </td>
                      <td className={styles.td}>
                        <div className={styles.actions}>
                          <button className={styles.actionView} onClick={() => setDetailModal(ticket)}>
                            View
                          </button>
                          {ticket.status !== 'resolved' && (
                            <>
                              <button className={styles.actionAssign} onClick={() => setAssignModal(ticket)}>
                                Assign
                              </button>
                              <button className={styles.actionResolve} onClick={() => handleResolve(ticket.id)}>
                                Resolve
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Staff Panel */}
          <div className={styles.staffPanel}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Support Team</h2>
            </div>
            <div className={styles.staffCards}>
              {mockSupportStaff.map(staff => (
                <div key={staff.id} className={styles.staffCard}>
                  <div className={styles.staffCardLeft}>
                    <div className={`${styles.staffCardAvatar} ${staff.status === 'active' ? styles.avatarActive : styles.avatarBusy}`}>
                      {staff.avatar}
                    </div>
                    <div>
                      <p className={styles.staffCardName}>{staff.name}</p>
                      <p className={styles.staffCardSpec}>{staff.specialization}</p>
                    </div>
                  </div>
                  <div className={styles.staffCardRight}>
                    <span className={`${styles.staffStatusBadge} ${staff.status === 'active' ? styles.badgeActive : styles.badgeBusy}`}>
                      {staff.status === 'active' ? 'Available' : 'Busy'}
                    </span>
                    <p className={styles.ticketCount}>{staff.assignedTickets} ticket{staff.assignedTickets !== 1 ? 's' : ''}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Resolution timeline */}
            <div className={styles.timeline}>
              <h3 className={styles.timelineTitle}>Recent Activity</h3>
              {mockTickets.filter(t => t.status === 'resolved').map(t => (
                <div key={t.id} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <div>
                    <p className={styles.timelineText}><strong>{t.salonName}</strong> · {t.issue}</p>
                    <p className={styles.timelineTime}>Resolved by {t.assignedStaff}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {assignModal && <AssignModal ticket={assignModal} onClose={() => setAssignModal(null)} onAssign={handleAssign} />}
      {detailModal && <DetailModal ticket={detailModal} onClose={() => setDetailModal(null)} onResolve={handleResolve} />}
    </div>
  );
};

export default ServiceTickets;
