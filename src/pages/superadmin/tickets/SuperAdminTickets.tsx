import React, { useState } from 'react';
import {
  Search, Plus, Clock, AlertCircle, X, ChevronDown,
  User, Tag, MessageSquare, CheckCircle, RefreshCw, Eye,
} from 'lucide-react';
import styles from './SuperAdminTickets.module.scss';

// ─── Types ───────────────────────────────────────────────────────────────────
type Status   = 'all' | 'open' | 'in_progress' | 'resolved';
type Priority = 'all' | 'high' | 'medium' | 'low';

interface Ticket {
  id: string;
  subject: string;
  user: string;
  salonName: string;
  priority: 'high' | 'medium' | 'low';
  status: 'open' | 'in_progress' | 'resolved';
  created: string;
  category: string;
  description: string;
  assignedTo: string;
}

// ─── Mock data (salon-specific) ───────────────────────────────────────────────
const INITIAL_TICKETS: Ticket[] = [
  { id:'TK-001', subject:'Cannot login to dashboard',          user:'john.doe@example.com',   salonName:'Glamour Studio',    priority:'high',   status:'open',        created:'2 hours ago',   category:'Auth',        description:'Staff member is unable to login. Password reset not working.',                          assignedTo:'Alice Admin' },
  { id:'TK-002', subject:'Payment gateway error on checkout',  user:'alice.j@example.com',    salonName:'Bliss Salon',       priority:'high',   status:'in_progress', created:'4 hours ago',   category:'Payment',     description:'UPI payments failing since this morning. Stripe integration showing 500 error.',        assignedTo:'Bob Support' },
  { id:'TK-003', subject:'Appointment slot not saving',        user:'bob.m@example.com',      salonName:'The Hair Hub',      priority:'medium', status:'open',        created:'1 day ago',     category:'Booking',     description:'When trying to save a new appointment slot it throws a validation error.',              assignedTo:'Unassigned'  },
  { id:'TK-004', subject:'SMS notifications not sending',      user:'carol.w@example.com',    salonName:'Radiance Beauty',   priority:'medium', status:'resolved',    created:'2 days ago',    category:'Notification',description:'Booking confirmation SMS not reaching customers after the last update.',              assignedTo:'Alice Admin' },
  { id:'TK-005', subject:'Salon profile picture not uploading',user:'david.l@example.com',    salonName:'Luxe Cuts',         priority:'high',   status:'in_progress', created:'3 days ago',    category:'Profile',     description:'Getting "file too large" error even for 200KB images.',                                assignedTo:'Bob Support' },
  { id:'TK-006', subject:'Wrong revenue shown in reports',     user:'eva.c@example.com',      salonName:'Nails & More',      priority:'low',    status:'open',        created:'4 days ago',    category:'Reports',     description:'Monthly revenue figure in the analytics page doesn\'t match actual bookings.',          assignedTo:'Unassigned'  },
  { id:'TK-007', subject:'Staff schedule export failing',      user:'frank.a@example.com',    salonName:'Style Factory',     priority:'low',    status:'resolved',    created:'5 days ago',    category:'Export',      description:'CSV export of weekly staff roster is incomplete — missing Sunday column.',             assignedTo:'Alice Admin' },
  { id:'TK-008', subject:'Two-factor authentication broken',   user:'grace.k@example.com',    salonName:'Beauty Lounge',     priority:'high',   status:'open',        created:'6 hours ago',   category:'Auth',        description:'2FA OTP is not arriving on the registered mobile number.',                              assignedTo:'Unassigned'  },
  { id:'TK-009', subject:'Online booking widget not loading',  user:'henry.p@example.com',    salonName:'Curl & Glow',       priority:'medium', status:'open',        created:'8 hours ago',   category:'Booking',     description:'Customers are unable to see the embedded booking widget on the salon website.',         assignedTo:'Unassigned'  },
  { id:'TK-010', subject:'Discount coupon not applying',       user:'isabella@example.com',   salonName:'Serene Spa',        priority:'low',    status:'in_progress', created:'1 day ago',     category:'Payment',     description:'20% off promo code entered correctly but amount not deducted from invoice.',           assignedTo:'Bob Support' },
];

const CATEGORIES = ['Auth','Payment','Booking','Notification','Profile','Reports','Export','Bug','Other'];
const PRIORITY_COLOR: Record<string, string> = { high:'#ef4444', medium:'#f97316', low:'#10b981' };
const STATUS_COLOR:   Record<string, string> = { open:'#3b82f6', in_progress:'#f97316', resolved:'#10b981' };
const STATUS_LABEL:   Record<string, string> = { open:'Open', in_progress:'In Progress', resolved:'Resolved' };

// ─── New Ticket Modal ─────────────────────────────────────────────────────────
interface NewTicketModalProps {
  onClose: () => void;
  onSubmit: (t: Ticket) => void;
}

const NewTicketModal: React.FC<NewTicketModalProps> = ({ onClose, onSubmit }) => {
  const [form, setForm] = useState({
    subject: '', user: '', salonName: '', priority: 'medium',
    category: 'Booking', description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.subject.trim())     e.subject     = 'Subject is required';
    if (!form.user.trim())        e.user        = 'Customer email is required';
    if (!form.salonName.trim())   e.salonName   = 'Salon name is required';
    if (!form.description.trim()) e.description = 'Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const newTicket: Ticket = {
      id: `TK-${String(Math.floor(Math.random() * 900) + 100)}`,
      subject: form.subject,
      user: form.user,
      salonName: form.salonName,
      priority: form.priority as Ticket['priority'],
      status: 'open',
      created: 'Just now',
      category: form.category,
      description: form.description,
      assignedTo: 'Unassigned',
    };
    onSubmit(newTicket);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHead}>
          <div>
            <h2 className={styles.modalTitle}>New Support Ticket</h2>
            <p className={styles.modalSub}>Fill in the details to create a ticket</p>
          </div>
          <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handle} className={styles.modalForm}>
          <div className={styles.formRow}>
            <div className={styles.field}>
              <label className={styles.label}>Subject *</label>
              <input className={`${styles.input} ${errors.subject ? styles.inputErr : ''}`} placeholder="Brief description of the issue" value={form.subject} onChange={e => set('subject', e.target.value)} />
              {errors.subject && <span className={styles.errMsg}>{errors.subject}</span>}
            </div>
          </div>

          <div className={styles.formRow2}>
            <div className={styles.field}>
              <label className={styles.label}>Customer Email *</label>
              <input className={`${styles.input} ${errors.user ? styles.inputErr : ''}`} placeholder="customer@example.com" type="email" value={form.user} onChange={e => set('user', e.target.value)} />
              {errors.user && <span className={styles.errMsg}>{errors.user}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Salon Name *</label>
              <input className={`${styles.input} ${errors.salonName ? styles.inputErr : ''}`} placeholder="e.g. Glamour Studio" value={form.salonName} onChange={e => set('salonName', e.target.value)} />
              {errors.salonName && <span className={styles.errMsg}>{errors.salonName}</span>}
            </div>
          </div>

          <div className={styles.formRow2}>
            <div className={styles.field}>
              <label className={styles.label}>Priority</label>
              <div className={styles.selectWrap}>
                <select className={styles.select} value={form.priority} onChange={e => set('priority', e.target.value)}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <ChevronDown size={14} className={styles.selectChevron} />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Category</label>
              <div className={styles.selectWrap}>
                <select className={styles.select} value={form.category} onChange={e => set('category', e.target.value)}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown size={14} className={styles.selectChevron} />
              </div>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Description *</label>
            <textarea className={`${styles.textarea} ${errors.description ? styles.inputErr : ''}`} placeholder="Describe the issue in detail..." rows={4} value={form.description} onChange={e => set('description', e.target.value)} />
            {errors.description && <span className={styles.errMsg}>{errors.description}</span>}
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.submitBtn}><Plus size={14} /> Create Ticket</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── View Ticket Modal ────────────────────────────────────────────────────────
interface ViewModalProps {
  ticket: Ticket;
  onClose: () => void;
  onStatusChange: (id: string, status: Ticket['status']) => void;
}

const ViewModal: React.FC<ViewModalProps> = ({ ticket, onClose, onStatusChange }) => (
  <div className={styles.overlay} onClick={onClose}>
    <div className={styles.modal} onClick={e => e.stopPropagation()}>
      <div className={styles.modalHead}>
        <div>
          <div className={styles.ticketIdBig}>{ticket.id}</div>
          <h2 className={styles.modalTitle}>{ticket.subject}</h2>
        </div>
        <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
      </div>

      <div className={styles.viewBody}>
        <div className={styles.viewGrid}>
          <div className={styles.viewItem}><User size={13} /><span>Customer</span><strong>{ticket.user}</strong></div>
          <div className={styles.viewItem}><Tag size={13} /><span>Salon</span><strong>{ticket.salonName}</strong></div>
          <div className={styles.viewItem}><AlertCircle size={13} /><span>Priority</span>
            <span className={styles.priorityBadge} style={{ background:`${PRIORITY_COLOR[ticket.priority]}15`, color:PRIORITY_COLOR[ticket.priority] }}>{ticket.priority}</span>
          </div>
          <div className={styles.viewItem}><MessageSquare size={13} /><span>Category</span><strong>{ticket.category}</strong></div>
          <div className={styles.viewItem}><Clock size={13} /><span>Created</span><strong>{ticket.created}</strong></div>
          <div className={styles.viewItem}><User size={13} /><span>Assigned To</span><strong>{ticket.assignedTo}</strong></div>
        </div>

        <div className={styles.descBox}>
          <div className={styles.descLabel}>Description</div>
          <p className={styles.descText}>{ticket.description}</p>
        </div>

        <div className={styles.statusActions}>
          <div className={styles.descLabel}>Update Status</div>
          <div className={styles.statusBtns}>
            {(['open','in_progress','resolved'] as Ticket['status'][]).map(s => (
              <button
                key={s}
                className={`${styles.statusBtn} ${ticket.status === s ? styles.statusBtnActive : ''}`}
                style={ticket.status === s ? { background:`${STATUS_COLOR[s]}15`, borderColor:STATUS_COLOR[s], color:STATUS_COLOR[s] } : {}}
                onClick={() => { onStatusChange(ticket.id, s); onClose(); }}
              >
                {s === 'resolved' ? <CheckCircle size={13} /> : s === 'in_progress' ? <RefreshCw size={13} /> : <Eye size={13} />}
                {STATUS_LABEL[s]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const SuperAdminTickets: React.FC = () => {
  const [tickets, setTickets]     = useState<Ticket[]>(INITIAL_TICKETS);
  const [query, setQuery]         = useState('');
  const [status, setStatus]       = useState<Status>('all');
  const [priority, setPriority]   = useState<Priority>('all');
  const [showNew, setShowNew]     = useState(false);
  const [viewTicket, setViewTicket] = useState<Ticket | null>(null);

  const list = tickets.filter(t => {
    const q = t.subject.toLowerCase().includes(query.toLowerCase()) ||
              t.user.toLowerCase().includes(query.toLowerCase()) ||
              t.salonName.toLowerCase().includes(query.toLowerCase());
    const s = status === 'all' || t.status === status;
    const p = priority === 'all' || t.priority === priority;
    return q && s && p;
  });

  const counts = {
    open:        tickets.filter(t => t.status === 'open').length,
    in_progress: tickets.filter(t => t.status === 'in_progress').length,
    resolved:    tickets.filter(t => t.status === 'resolved').length,
  };

  const addTicket = (t: Ticket) => setTickets(prev => [t, ...prev]);

  const changeStatus = (id: string, s: Ticket['status']) =>
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: s } : t));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Service Tickets</h1>
          <p className={styles.subtitle}>Manage and resolve user support requests</p>
        </div>
        <button className={styles.addBtn} onClick={() => setShowNew(true)}>
          <Plus size={15} /> New Ticket
        </button>
      </div>

      {/* Summary cards */}
      <div className={styles.summaryGrid}>
        {[
          { label:'Open',        val:counts.open,        color:'#3b82f6' },
          { label:'In Progress', val:counts.in_progress, color:'#f97316' },
          { label:'Resolved',    val:counts.resolved,    color:'#10b981' },
          { label:'Total',       val:tickets.length,     color:'#7c4dff' },
        ].map(s => (
          <div key={s.label} className={styles.summaryCard} style={{ borderLeft:`3px solid ${s.color}` }}>
            <div className={styles.summaryVal} style={{ color:s.color }}>{s.val}</div>
            <div className={styles.summaryLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon} />
          <input className={styles.search} placeholder="Search by subject, email or salon..." value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <div className={styles.selectWrap}>
          <select className={styles.select} value={status} onChange={e => setStatus(e.target.value as Status)}>
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
          <ChevronDown size={13} className={styles.selectChevron} />
        </div>
        <div className={styles.selectWrap}>
          <select className={styles.select} value={priority} onChange={e => setPriority(e.target.value as Priority)}>
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <ChevronDown size={13} className={styles.selectChevron} />
        </div>
      </div>

      {/* Ticket list */}
      <div className={styles.ticketList}>
        {list.map(t => (
          <div key={t.id} className={styles.ticketCard}>
            <div className={styles.ticketLeft}>
              <div className={styles.priorityDot} style={{ background:PRIORITY_COLOR[t.priority] }} />
              <div className={styles.ticketBody}>
                <div className={styles.ticketIdRow}>
                  <span className={styles.ticketId}>{t.id}</span>
                  <span className={styles.salonTag}>🏪 {t.salonName}</span>
                </div>
                <div className={styles.ticketSubject}>{t.subject}</div>
                <div className={styles.ticketMeta}>
                  <span>{t.user}</span>
                  <span className={styles.catTag}>{t.category}</span>
                </div>
              </div>
            </div>
            <div className={styles.ticketRight}>
              <span className={styles.priorityBadge} style={{ background:`${PRIORITY_COLOR[t.priority]}15`, color:PRIORITY_COLOR[t.priority] }}>
                <AlertCircle size={11} /> {t.priority}
              </span>
              <span className={styles.statusBadge} style={{ background:`${STATUS_COLOR[t.status]}15`, color:STATUS_COLOR[t.status] }}>
                {STATUS_LABEL[t.status]}
              </span>
              <div className={styles.timeRow}><Clock size={11} /> {t.created}</div>
              <button className={styles.viewBtn} onClick={() => setViewTicket(t)}>
                <Eye size={13} /> View
              </button>
            </div>
          </div>
        ))}
        {list.length === 0 && (
          <div className={styles.empty}>
            <MessageSquare size={32} />
            <span>No tickets found.</span>
          </div>
        )}
      </div>

      {/* Modals */}
      {showNew    && <NewTicketModal onClose={() => setShowNew(false)} onSubmit={addTicket} />}
      {viewTicket && <ViewModal ticket={viewTicket} onClose={() => setViewTicket(null)} onStatusChange={changeStatus} />}
    </div>
  );
};

export default SuperAdminTickets;
