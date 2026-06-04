import React, { useState, useMemo } from 'react';
import {
  Search, Plus, X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  Pencil, Trash2, Eye, Phone, Mail, User, Calendar, Tag, MessageSquare,
  ArrowUpDown,
} from 'lucide-react';
import styles from './SuperAdminLeads.module.scss';

// ─── Types ────────────────────────────────────────────────────────────────────
type LeadStatus = 'new' | 'contacted' | 'follow_up' | 'converted' | 'closed' | 'lost';
type LeadSource = 'Website' | 'Instagram' | 'Facebook' | 'Referral' | 'Walk-in' | 'Google Ads' | 'WhatsApp';
type SortField  = 'name' | 'createdDate' | 'status' | 'source';
type SortDir    = 'asc' | 'desc';

interface Lead {
  id: string;
  name: string;
  mobile: string;
  email: string;
  source: LeadSource;
  status: LeadStatus;
  assignedTo: string;
  salonInterest: string;
  notes: string;
  createdDate: string;
  lastContact: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const STATUSES: { value: LeadStatus; label: string; color: string; bg: string }[] = [
  { value: 'new',        label: 'New',        color: '#3b82f6', bg: '#eff6ff'  },
  { value: 'contacted',  label: 'Contacted',  color: '#8b5cf6', bg: '#f5f3ff'  },
  { value: 'follow_up',  label: 'Follow Up',  color: '#f97316', bg: '#fff7ed'  },
  { value: 'converted',  label: 'Converted',  color: '#10b981', bg: '#ecfdf5'  },
  { value: 'closed',     label: 'Closed',     color: '#64748b', bg: '#f8fafc'  },
  { value: 'lost',       label: 'Lost',       color: '#ef4444', bg: '#fef2f2'  },
];

const SOURCES: LeadSource[] = ['Website','Instagram','Facebook','Referral','Walk-in','Google Ads','WhatsApp'];
const AGENTS  = ['Alice Admin','Bob Support','Carol Manager','David Agent','Unassigned'];
const SALONS  = ['Hair Services','Nail Care','Skin Care','Massage & Body','Makeup & Beauty','Bridal Packages','Spa Treatments','Men\'s Grooming'];

const statusMeta = (s: LeadStatus) => STATUSES.find(x => x.value === s)!;

// ─── Mock Data ────────────────────────────────────────────────────────────────
const INITIAL_LEADS: Lead[] = [
  { id:'LD-001', name:'Priya Sharma',      mobile:'+91 98765 43210', email:'priya.s@email.com',    source:'Instagram',  status:'new',        assignedTo:'Alice Admin',   salonInterest:'Hair Services',    notes:'Interested in hair coloring package.',            createdDate:'2024-05-18', lastContact:'2024-05-18' },
  { id:'LD-002', name:'Anjali Mehta',      mobile:'+91 87654 32109', email:'anjali.m@email.com',   source:'Website',    status:'contacted',  assignedTo:'Bob Support',   salonInterest:'Bridal Packages',  notes:'Looking for a bridal package in June.',           createdDate:'2024-05-17', lastContact:'2024-05-18' },
  { id:'LD-003', name:'Ritu Patel',        mobile:'+91 76543 21098', email:'ritu.p@email.com',     source:'Referral',   status:'follow_up',  assignedTo:'Carol Manager', salonInterest:'Nail Care',        notes:'Callback requested for Thursday afternoon.',      createdDate:'2024-05-16', lastContact:'2024-05-17' },
  { id:'LD-004', name:'Sunita Verma',      mobile:'+91 65432 10987', email:'sunita.v@email.com',   source:'Facebook',   status:'converted',  assignedTo:'Alice Admin',   salonInterest:'Skin Care',        notes:'Booked facial + cleanup combo.',                  createdDate:'2024-05-14', lastContact:'2024-05-16' },
  { id:'LD-005', name:'Kavya Nair',        mobile:'+91 54321 09876', email:'kavya.n@email.com',    source:'WhatsApp',   status:'new',        assignedTo:'Unassigned',    salonInterest:'Spa Treatments',   notes:'Enquired about weekend spa packages.',            createdDate:'2024-05-18', lastContact:'2024-05-18' },
  { id:'LD-006', name:'Deepa Rao',         mobile:'+91 43210 98765', email:'deepa.r@email.com',    source:'Google Ads', status:'contacted',  assignedTo:'David Agent',   salonInterest:'Makeup & Beauty',  notes:'Party makeup inquiry for next week.',             createdDate:'2024-05-15', lastContact:'2024-05-17' },
  { id:'LD-007', name:'Meena Joshi',       mobile:'+91 32109 87654', email:'meena.j@email.com',    source:'Walk-in',    status:'lost',       assignedTo:'Bob Support',   salonInterest:'Hair Services',    notes:'Price too high, chose competitor.',               createdDate:'2024-05-12', lastContact:'2024-05-14' },
  { id:'LD-008', name:'Pooja Gupta',       mobile:'+91 21098 76543', email:'pooja.g@email.com',    source:'Instagram',  status:'follow_up',  assignedTo:'Alice Admin',   salonInterest:'Massage & Body',   notes:'Send pricing details before follow-up.',          createdDate:'2024-05-13', lastContact:'2024-05-16' },
  { id:'LD-009', name:'Sneha Iyer',        mobile:'+91 10987 65432', email:'sneha.i@email.com',    source:'Website',    status:'converted',  assignedTo:'Carol Manager', salonInterest:'Nail Care',        notes:'Monthly subscription plan sold.',                 createdDate:'2024-05-10', lastContact:'2024-05-15' },
  { id:'LD-010', name:'Lakshmi Pillai',    mobile:'+91 99887 76655', email:'lakshmi.p@email.com',  source:'Referral',   status:'new',        assignedTo:'Unassigned',    salonInterest:'Men\'s Grooming',  notes:'Enquired for husband\'s grooming package.',       createdDate:'2024-05-18', lastContact:'2024-05-18' },
  { id:'LD-011', name:'Divya Menon',       mobile:'+91 88776 65544', email:'divya.m@email.com',    source:'Facebook',   status:'closed',     assignedTo:'David Agent',   salonInterest:'Skin Care',        notes:'Service completed. Highly satisfied.',            createdDate:'2024-05-08', lastContact:'2024-05-13' },
  { id:'LD-012', name:'Radha Krishnan',    mobile:'+91 77665 54433', email:'radha.k@email.com',    source:'WhatsApp',   status:'follow_up',  assignedTo:'Bob Support',   salonInterest:'Bridal Packages',  notes:'Wedding date confirmed — follow up for booking.', createdDate:'2024-05-11', lastContact:'2024-05-17' },
  { id:'LD-013', name:'Nisha Agarwal',     mobile:'+91 66554 43322', email:'nisha.a@email.com',    source:'Google Ads', status:'contacted',  assignedTo:'Alice Admin',   salonInterest:'Hair Services',    notes:'Interested in keratin treatment.',                createdDate:'2024-05-16', lastContact:'2024-05-18' },
  { id:'LD-014', name:'Tara Singh',        mobile:'+91 55443 32211', email:'tara.s@email.com',     source:'Walk-in',    status:'new',        assignedTo:'Unassigned',    salonInterest:'Makeup & Beauty',  notes:'Walked in for brochure, follow up tomorrow.',    createdDate:'2024-05-18', lastContact:'2024-05-18' },
  { id:'LD-015', name:'Bhavna Shah',       mobile:'+91 44332 21100', email:'bhavna.s@email.com',   source:'Instagram',  status:'converted',  assignedTo:'Carol Manager', salonInterest:'Spa Treatments',   notes:'Anniversary spa package booked.',                 createdDate:'2024-05-09', lastContact:'2024-05-14' },
];

const PAGE_SIZE = 8;

// ─── Blank form ───────────────────────────────────────────────────────────────
const blankForm = (): Omit<Lead,'id'|'createdDate'|'lastContact'> => ({
  name:'', mobile:'', email:'', source:'Website', status:'new',
  assignedTo:'Unassigned', salonInterest:'Hair Services', notes:'',
});

// ─── Lead Form Modal (Add / Edit) ─────────────────────────────────────────────
interface FormModalProps {
  initial: Omit<Lead,'id'|'createdDate'|'lastContact'>;
  title: string;
  onClose: () => void;
  onSave: (data: Omit<Lead,'id'|'createdDate'|'lastContact'>) => void;
}

const FormModal: React.FC<FormModalProps> = ({ initial, title, onClose, onSave }) => {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string,string>>({});

  const set = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const e: Record<string,string> = {};
    if (!form.name.trim())   e.name   = 'Name is required';
    if (!form.mobile.trim()) e.mobile = 'Mobile is required';
    if (!form.email.trim())  e.email  = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSave(form);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHead}>
          <div>
            <h2 className={styles.modalTitle}>{title}</h2>
            <p className={styles.modalSub}>Fill in lead information below</p>
          </div>
          <button className={styles.closeBtn} onClick={onClose}><X size={18}/></button>
        </div>

        <form onSubmit={handle} className={styles.modalForm}>
          {/* Row 1 */}
          <div className={styles.row2}>
            <div className={styles.field}>
              <label className={styles.label}>Lead Name *</label>
              <input className={`${styles.input} ${errors.name?styles.err:''}`} placeholder="Full name" value={form.name} onChange={e=>set('name',e.target.value)}/>
              {errors.name && <span className={styles.errMsg}>{errors.name}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Mobile Number *</label>
              <input className={`${styles.input} ${errors.mobile?styles.err:''}`} placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={e=>set('mobile',e.target.value)}/>
              {errors.mobile && <span className={styles.errMsg}>{errors.mobile}</span>}
            </div>
          </div>
          {/* Row 2 */}
          <div className={styles.row2}>
            <div className={styles.field}>
              <label className={styles.label}>Email *</label>
              <input type="email" className={`${styles.input} ${errors.email?styles.err:''}`} placeholder="email@example.com" value={form.email} onChange={e=>set('email',e.target.value)}/>
              {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Source</label>
              <div className={styles.selWrap}>
                <select className={styles.sel} value={form.source} onChange={e=>set('source',e.target.value)}>
                  {SOURCES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronDown size={13} className={styles.selIcon}/>
              </div>
            </div>
          </div>
          {/* Row 3 */}
          <div className={styles.row2}>
            <div className={styles.field}>
              <label className={styles.label}>Status</label>
              <div className={styles.selWrap}>
                <select className={styles.sel} value={form.status} onChange={e=>set('status',e.target.value)}>
                  {STATUSES.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                <ChevronDown size={13} className={styles.selIcon}/>
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Assigned To</label>
              <div className={styles.selWrap}>
                <select className={styles.sel} value={form.assignedTo} onChange={e=>set('assignedTo',e.target.value)}>
                  {AGENTS.map(a=><option key={a} value={a}>{a}</option>)}
                </select>
                <ChevronDown size={13} className={styles.selIcon}/>
              </div>
            </div>
          </div>
          {/* Row 4 */}
          <div className={styles.field}>
            <label className={styles.label}>Salon / Service Interest</label>
            <div className={styles.selWrap}>
              <select className={styles.sel} value={form.salonInterest} onChange={e=>set('salonInterest',e.target.value)}>
                {SALONS.map(s=><option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown size={13} className={styles.selIcon}/>
            </div>
          </div>
          {/* Notes */}
          <div className={styles.field}>
            <label className={styles.label}>Notes</label>
            <textarea className={styles.textarea} rows={3} placeholder="Add any notes about this lead..." value={form.notes} onChange={e=>set('notes',e.target.value)}/>
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn}><Plus size={14}/> {title.startsWith('Edit') ? 'Update Lead' : 'Add Lead'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── View Modal ───────────────────────────────────────────────────────────────
const ViewModal: React.FC<{ lead: Lead; onClose:()=>void; onEdit:()=>void }> = ({ lead, onClose, onEdit }) => {
  const sm = statusMeta(lead.status);
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e=>e.stopPropagation()}>
        <div className={styles.modalHead}>
          <div>
            <div className={styles.viewId}>{lead.id}</div>
            <h2 className={styles.modalTitle}>{lead.name}</h2>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className={styles.editBtnSm} onClick={onEdit}><Pencil size={14}/> Edit</button>
            <button className={styles.closeBtn} onClick={onClose}><X size={18}/></button>
          </div>
        </div>

        <div className={styles.viewBody}>
          <div className={styles.viewGrid}>
            <div className={styles.viewItem}><Phone size={13}/><span>Mobile</span><strong>{lead.mobile}</strong></div>
            <div className={styles.viewItem}><Mail size={13}/><span>Email</span><strong>{lead.email}</strong></div>
            <div className={styles.viewItem}><Tag size={13}/><span>Source</span><strong>{lead.source}</strong></div>
            <div className={styles.viewItem}><User size={13}/><span>Assigned To</span><strong>{lead.assignedTo}</strong></div>
            <div className={styles.viewItem}><Calendar size={13}/><span>Created</span><strong>{lead.createdDate}</strong></div>
            <div className={styles.viewItem}><Calendar size={13}/><span>Last Contact</span><strong>{lead.lastContact}</strong></div>
          </div>
          <div className={styles.viewItem} style={{padding:'14px',borderRadius:10,background:'#f8fafc'}}>
            <Tag size={13}/><span>Salon Interest</span><strong>{lead.salonInterest}</strong>
          </div>
          <div className={styles.statusRow}>
            <span className={styles.label}>Status</span>
            <span className={styles.statusBadge} style={{background:sm.bg,color:sm.color}}>
              <span className={styles.dot} style={{background:sm.color}}/>
              {sm.label}
            </span>
          </div>
          {lead.notes && (
            <div className={styles.notesBox}>
              <div className={styles.notesLabel}><MessageSquare size={13}/> Notes</div>
              <p className={styles.notesText}>{lead.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Delete Confirm ───────────────────────────────────────────────────────────
const DeleteModal: React.FC<{ name:string; onClose:()=>void; onConfirm:()=>void }> = ({ name, onClose, onConfirm }) => (
  <div className={styles.overlay} onClick={onClose}>
    <div className={`${styles.modal} ${styles.deleteModal}`} onClick={e=>e.stopPropagation()}>
      <div className={styles.deleteIcon}>🗑️</div>
      <h3 className={styles.deleteTitle}>Delete Lead?</h3>
      <p className={styles.deleteSub}>Are you sure you want to delete <strong>{name}</strong>? This action cannot be undone.</p>
      <div className={styles.deleteActions}>
        <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
        <button className={styles.deleteConfirmBtn} onClick={onConfirm}>Yes, Delete</button>
      </div>
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const SuperAdminLeads: React.FC = () => {
  const [leads, setLeads]           = useState<Lead[]>(INITIAL_LEADS);
  const [query, setQuery]           = useState('');
  const [filterStatus, setFS]       = useState<LeadStatus|'all'>('all');
  const [filterSource, setFSrc]     = useState<LeadSource|'all'>('all');
  const [filterAgent, setFA]        = useState<string>('all');
  const [sortField, setSortField]   = useState<SortField>('createdDate');
  const [sortDir, setSortDir]       = useState<SortDir>('desc');
  const [page, setPage]             = useState(1);

  const [showAdd,   setShowAdd]     = useState(false);
  const [editLead,  setEditLead]    = useState<Lead|null>(null);
  const [viewLead,  setViewLead]    = useState<Lead|null>(null);
  const [deleteLead,setDeleteLead]  = useState<Lead|null>(null);

  // Counts by status
  const counts = useMemo(()=>
    STATUSES.reduce((acc, s) => ({ ...acc, [s.value]: leads.filter(l=>l.status===s.value).length }), {} as Record<string,number>)
  ,[leads]);

  // Filter + search
  const filtered = useMemo(()=> leads.filter(l=>{
    const q = query.toLowerCase();
    const matchQ = !q || l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q) || l.mobile.includes(q);
    const matchS  = filterStatus==='all' || l.status===filterStatus;
    const matchSrc= filterSource==='all' || l.source===filterSource;
    const matchA  = filterAgent==='all'  || l.assignedTo===filterAgent;
    return matchQ && matchS && matchSrc && matchA;
  }),[leads,query,filterStatus,filterSource,filterAgent]);

  // Sort
  const sorted = useMemo(()=>[...filtered].sort((a,b)=>{
    let va = a[sortField], vb = b[sortField];
    return sortDir==='asc' ? (va<vb?-1:1) : (va>vb?-1:1);
  }),[filtered,sortField,sortDir]);

  // Pagination
  const totalPages = Math.ceil(sorted.length/PAGE_SIZE);
  const paginated  = sorted.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const sort = (f: SortField) => {
    if (sortField===f) setSortDir(d=>d==='asc'?'desc':'asc');
    else { setSortField(f); setSortDir('asc'); }
    setPage(1);
  };

  const SortIcon = ({ f }: { f: SortField }) =>
    sortField===f
      ? (sortDir==='asc' ? <ChevronUp size={13}/> : <ChevronDown size={13}/>)
      : <ArrowUpDown size={12} style={{opacity:0.35}}/>;

  // CRUD
  const addLead = (data: Omit<Lead,'id'|'createdDate'|'lastContact'>) => {
    const today = new Date().toISOString().split('T')[0];
    setLeads(prev=>[{ id:`LD-${String(prev.length+1).padStart(3,'0')}`, ...data, createdDate:today, lastContact:today }, ...prev]);
    setShowAdd(false); setPage(1);
  };

  const updateLead = (data: Omit<Lead,'id'|'createdDate'|'lastContact'>) => {
    if (!editLead) return;
    setLeads(prev=>prev.map(l=>l.id===editLead.id ? { ...l, ...data, lastContact:new Date().toISOString().split('T')[0] } : l));
    setEditLead(null);
  };

  const deleteFn = () => {
    if (!deleteLead) return;
    setLeads(prev=>prev.filter(l=>l.id!==deleteLead.id));
    setDeleteLead(null);
    if (paginated.length===1 && page>1) setPage(p=>p-1);
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Leads</h1>
          <p className={styles.subtitle}>Manage and track all salon leads from one place</p>
        </div>
        <button className={styles.addBtn} onClick={()=>setShowAdd(true)}>
          <Plus size={15}/> Add Lead
        </button>
      </div>

      {/* Status summary chips */}
      <div className={styles.statusBar}>
        <button className={`${styles.chip} ${filterStatus==='all'?styles.chipActive:''}`} onClick={()=>{setFS('all');setPage(1);}}>
          <span className={styles.chipCount}>{leads.length}</span> All
        </button>
        {STATUSES.map(s=>(
          <button key={s.value} className={`${styles.chip} ${filterStatus===s.value?styles.chipActive:''}`}
            style={filterStatus===s.value?{borderColor:s.color,background:s.bg,color:s.color}:{}}
            onClick={()=>{setFS(s.value);setPage(1);}}>
            <span className={styles.chipDot} style={{background:s.color}}/>
            <span className={styles.chipCount}>{counts[s.value]??0}</span> {s.label}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon}/>
          <input className={styles.search} placeholder="Search by name, email or mobile..." value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}}/>
          {query && <button className={styles.clearSearch} onClick={()=>setQuery('')}><X size={13}/></button>}
        </div>
        <div className={styles.selWrap}>
          <select className={styles.sel} value={filterSource} onChange={e=>{setFSrc(e.target.value as LeadSource|'all');setPage(1);}}>
            <option value="all">All Sources</option>
            {SOURCES.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
          <ChevronDown size={13} className={styles.selIcon}/>
        </div>
        <div className={styles.selWrap}>
          <select className={styles.sel} value={filterAgent} onChange={e=>{setFA(e.target.value);setPage(1);}}>
            <option value="all">All Agents</option>
            {AGENTS.map(a=><option key={a} value={a}>{a}</option>)}
          </select>
          <ChevronDown size={13} className={styles.selIcon}/>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th className={styles.sortTh} onClick={()=>sort('name')}>Lead Name <SortIcon f="name"/></th>
              <th>Mobile</th>
              <th>Email</th>
              <th className={styles.sortTh} onClick={()=>sort('source')}>Source <SortIcon f="source"/></th>
              <th className={styles.sortTh} onClick={()=>sort('status')}>Status <SortIcon f="status"/></th>
              <th>Assigned To</th>
              <th className={styles.sortTh} onClick={()=>sort('createdDate')}>Created <SortIcon f="createdDate"/></th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((lead, i) => {
              const sm = statusMeta(lead.status);
              return (
                <tr key={lead.id}>
                  <td className={styles.idCell}>{(page-1)*PAGE_SIZE + i + 1}</td>
                  <td>
                    <div className={styles.nameCell}>
                      <div className={styles.avatar}>{lead.name.charAt(0)}</div>
                      <div>
                        <div className={styles.leadName}>{lead.name}</div>
                        <div className={styles.leadId}>{lead.id}</div>
                      </div>
                    </div>
                  </td>
                  <td><div className={styles.mobileCell}><Phone size={12}/>{lead.mobile}</div></td>
                  <td><div className={styles.emailCell}>{lead.email}</div></td>
                  <td><span className={styles.sourceBadge}>{lead.source}</span></td>
                  <td>
                    <span className={styles.statusBadge} style={{background:sm.bg,color:sm.color}}>
                      <span className={styles.dot} style={{background:sm.color}}/>
                      {sm.label}
                    </span>
                  </td>
                  <td className={styles.agentCell}>{lead.assignedTo}</td>
                  <td className={styles.dateCell}>{lead.createdDate}</td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} title="View" onClick={()=>setViewLead(lead)}><Eye size={14}/></button>
                      <button className={styles.actionBtn} title="Edit" onClick={()=>setEditLead(lead)}><Pencil size={14}/></button>
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} title="Delete" onClick={()=>setDeleteLead(lead)}><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {paginated.length === 0 && (
          <div className={styles.empty}>
            <User size={32}/>
            <span>No leads found. Try adjusting filters.</span>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.pageInfo}>
            Showing {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE,sorted.length)} of {sorted.length} leads
          </span>
          <div className={styles.pageControls}>
            <button className={styles.pageBtn} disabled={page===1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={15}/></button>
            {Array.from({length:totalPages},(_,i)=>i+1).map(p=>(
              <button key={p} className={`${styles.pageBtn} ${p===page?styles.pageBtnActive:''}`} onClick={()=>setPage(p)}>{p}</button>
            ))}
            <button className={styles.pageBtn} disabled={page===totalPages} onClick={()=>setPage(p=>p+1)}><ChevronRight size={15}/></button>
          </div>
        </div>
      )}

      {/* Modals */}
      {showAdd   && <FormModal title="Add New Lead"    initial={blankForm()} onClose={()=>setShowAdd(false)}  onSave={addLead}/>}
      {editLead  && <FormModal title={`Edit Lead — ${editLead.id}`} initial={{ name:editLead.name, mobile:editLead.mobile, email:editLead.email, source:editLead.source, status:editLead.status, assignedTo:editLead.assignedTo, salonInterest:editLead.salonInterest, notes:editLead.notes }} onClose={()=>setEditLead(null)} onSave={updateLead}/>}
      {viewLead  && <ViewModal lead={viewLead} onClose={()=>setViewLead(null)} onEdit={()=>{setEditLead(viewLead);setViewLead(null);}}/>}
      {deleteLead && <DeleteModal name={deleteLead.name} onClose={()=>setDeleteLead(null)} onConfirm={deleteFn}/>}
    </div>
  );
};

export default SuperAdminLeads;
