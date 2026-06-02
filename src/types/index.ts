// ─── Auth Role (used in login/session/guards) ─────────────────────────────────
export type AppRole = 'user' | 'admin' | 'superadmin';

// ─── User Types ───────────────────────────────────────────────────────────────
export type UserRole = 'super_admin' | 'admin' | 'staff' | 'user';
export type UserStatus = 'active' | 'inactive' | 'banned';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar: string;
  joinedAt: string;
  lastLogin: string;
}

// ─── Salon Types ──────────────────────────────────────────────────────────────
export type SalonStatus = 'approved' | 'pending' | 'rejected';

export interface Salon {
  id: string;
  name: string;
  owner: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  status: SalonStatus;
  plan: 'basic' | 'pro' | 'enterprise';
  bookings: number;
  revenue: number;
  joinedAt: string;
  services: string[];
}

// ─── Feature Types ────────────────────────────────────────────────────────────
export type FeatureRole = 'admin' | 'staff';

export interface Feature {
  id: string;
  name: string;
  description: string;
  category: string;
  enabledFor: FeatureRole[];
}

// ─── Log Types ────────────────────────────────────────────────────────────────
export type LogAction = 'login' | 'logout' | 'create' | 'update' | 'delete' | 'approve' | 'reject' | 'ban' | 'feature_toggle';
export type LogLevel = 'info' | 'warning' | 'error' | 'success';

export interface SystemLog {
  id: string;
  action: LogAction;
  level: LogLevel;
  actor: string;
  target: string;
  details: string;
  timestamp: string;
  ip: string;
}

// ─── Service Ticket Types ─────────────────────────────────────────────────────
export type TicketStatus = 'pending' | 'in_progress' | 'resolved';
export type TicketPriority = 'low' | 'medium' | 'high';

export interface ServiceTicket {
  id: string;
  salonName: string;
  issue: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignedStaff: string | null;
  createdAt: string;
  updatedAt: string;
  description: string;
}

export interface SupportStaff {
  id: string;
  name: string;
  avatar: string;
  status: 'active' | 'busy';
  assignedTickets: number;
  specialization: string;
}

// ─── Registration Types ───────────────────────────────────────────────────────
export type VerificationStatus = 'idle' | 'loading' | 'verified' | 'not_found' | 'error';

export interface RegisteredUser {
  mobile: string;
  name: string;
  email: string;
  salonName: string;
  joinedAt: string;
  status: 'active' | 'pending' | 'blocked';
}

// ─── Stats Types ──────────────────────────────────────────────────────────────
export interface StatCard {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  color: string;
}
