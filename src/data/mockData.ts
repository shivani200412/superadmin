import type { User, Salon, Feature, SystemLog, ServiceTicket, SupportStaff, RegisteredUser } from '../types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Aria Sharma',     email: 'aria@salonx.io',    role: 'admin',       status: 'active',   avatar: 'AS', joinedAt: '2024-01-15', lastLogin: '2024-04-22' },
  { id: 'u2', name: 'Jake Rivera',     email: 'jake@mail.com',     role: 'staff',       status: 'active',   avatar: 'JR', joinedAt: '2024-02-03', lastLogin: '2024-04-21' },
  { id: 'u3', name: 'Nina Kapoor',     email: 'nina@kapoor.in',    role: 'user',        status: 'inactive', avatar: 'NK', joinedAt: '2024-02-20', lastLogin: '2024-03-10' },
  { id: 'u4', name: 'Sam Wu',          email: 'sam.wu@bizx.com',   role: 'admin',       status: 'active',   avatar: 'SW', joinedAt: '2024-01-28', lastLogin: '2024-04-22' },
  { id: 'u5', name: 'Lena Müller',     email: 'lena@studio.de',    role: 'staff',       status: 'banned',   avatar: 'LM', joinedAt: '2024-03-05', lastLogin: '2024-03-18' },
  { id: 'u6', name: 'Carlos Diaz',     email: 'cdiaz@salon.mx',    role: 'user',        status: 'active',   avatar: 'CD', joinedAt: '2024-03-22', lastLogin: '2024-04-20' },
  { id: 'u7', name: 'Priya Nair',      email: 'priya@nairsalon.in',role: 'admin',       status: 'active',   avatar: 'PN', joinedAt: '2024-04-01', lastLogin: '2024-04-22' },
  { id: 'u8', name: 'Tom Beckett',     email: 'tom@hair.uk',       role: 'staff',       status: 'active',   avatar: 'TB', joinedAt: '2024-04-10', lastLogin: '2024-04-19' },
  { id: 'u9', name: 'Zara Ahmed',      email: 'zara@glamour.ae',   role: 'user',        status: 'inactive', avatar: 'ZA', joinedAt: '2024-04-12', lastLogin: '2024-04-15' },
  { id: 'u10',name: 'Maya Patel',      email: 'maya@salonx.io',    role: 'super_admin', status: 'active',   avatar: 'MP', joinedAt: '2024-01-01', lastLogin: '2024-04-22' },
];

export const mockSalons: Salon[] = [
  { id: 's1', name: 'Luxe & Co.',     owner: 'Aria Sharma',  email: 'luxe@mail.com',    phone: '+91 98765 43210', address: '14 MG Road',     city: 'Bengaluru', status: 'approved', plan: 'pro',        bookings: 842,  revenue: 128400, joinedAt: '2024-01-10', services: ['Haircut','Color','Spa'] },
  { id: 's2', name: 'Glam Studio',    owner: 'Sam Wu',       email: 'glam@biz.com',     phone: '+91 87654 32109', address: '5 Park St',      city: 'Mumbai',    status: 'pending',  plan: 'basic',      bookings: 120,  revenue:  18200, joinedAt: '2024-04-20', services: ['Haircut','Nail'] },
  { id: 's3', name: 'Bliss Parlour',  owner: 'Nina Kapoor',  email: 'bliss@kpr.in',     phone: '+91 76543 21098', address: '9 Lake Avenue',  city: 'Pune',      status: 'approved', plan: 'enterprise', bookings: 2140, revenue: 340000, joinedAt: '2023-12-01', services: ['Haircut','Color','Spa','Nail','Makeup'] },
  { id: 's4', name: 'Chic Cuts',      owner: 'Jake Rivera',  email: 'chic@mail.com',    phone: '+1 415 555 0192', address: '88 Union St',    city: 'San Jose',  status: 'rejected', plan: 'basic',      bookings: 0,    revenue:      0, joinedAt: '2024-04-18', services: ['Haircut'] },
  { id: 's5', name: 'Aura Wellness',  owner: 'Priya Nair',   email: 'aura@nair.in',     phone: '+91 65432 10987', address: '22 Beach Road',  city: 'Chennai',   status: 'approved', plan: 'pro',        bookings: 560,  revenue:  86500, joinedAt: '2024-02-14', services: ['Spa','Massage','Facial'] },
  { id: 's6', name: 'Radiance Salon', owner: 'Zara Ahmed',   email: 'radiance@ae.com',  phone: '+971 50 123 4567','address': 'D7, DIFC',     city: 'Dubai',     status: 'pending',  plan: 'pro',        bookings: 88,   revenue:  14200, joinedAt: '2024-04-21', services: ['Haircut','Color','Makeup'] },
];

export const mockFeatures: Feature[] = [
  { id: 'f1',  name: 'Dashboard Analytics',  description: 'View revenue & booking charts',        category: 'Core',     enabledFor: ['admin','staff'] },
  { id: 'f2',  name: 'Customer Management',  description: 'Add, edit and archive customers',      category: 'Core',     enabledFor: ['admin'] },
  { id: 'f3',  name: 'Booking Control',      description: 'Manage appointment scheduling',        category: 'Core',     enabledFor: ['admin','staff'] },
  { id: 'f4',  name: 'Staff Management',     description: 'Invite and manage staff members',      category: 'HR',       enabledFor: ['admin'] },
  { id: 'f5',  name: 'Payroll Module',       description: 'Calculate and export payroll data',    category: 'HR',       enabledFor: ['admin'] },
  { id: 'f6',  name: 'Inventory Tracking',   description: 'Track product stock and usage',        category: 'Finance',  enabledFor: ['admin','staff'] },
  { id: 'f7',  name: 'Revenue Reports',      description: 'Export detailed financial reports',    category: 'Finance',  enabledFor: ['admin'] },
  { id: 'f8',  name: 'SMS Notifications',    description: 'Send automated SMS reminders',         category: 'Comms',    enabledFor: ['admin','staff'] },
  { id: 'f9',  name: 'Email Campaigns',      description: 'Create & send marketing emails',       category: 'Comms',    enabledFor: ['admin'] },
  { id: 'f10', name: 'Loyalty Program',      description: 'Manage customer loyalty points',       category: 'Marketing',enabledFor: ['admin','staff'] },
  { id: 'f11', name: 'Gift Cards',           description: 'Issue and redeem gift cards',          category: 'Marketing',enabledFor: ['admin'] },
  { id: 'f12', name: 'Service Catalogue',    description: 'Define and price services',            category: 'Config',   enabledFor: ['admin'] },
];

export const mockLogs: SystemLog[] = [
  { id: 'l1',  action: 'login',          level: 'info',    actor: 'Maya Patel',  target: 'System',        details: 'Super admin login from new IP',       timestamp: '2024-04-22T08:01:12Z', ip: '203.0.113.10' },
  { id: 'l2',  action: 'approve',        level: 'success', actor: 'Maya Patel',  target: 'Luxe & Co.',    details: 'Salon approved and activated',         timestamp: '2024-04-22T08:15:44Z', ip: '203.0.113.10' },
  { id: 'l3',  action: 'ban',            level: 'warning', actor: 'Maya Patel',  target: 'Lena Müller',   details: 'User banned for violating TOS',         timestamp: '2024-04-22T09:02:31Z', ip: '203.0.113.10' },
  { id: 'l4',  action: 'feature_toggle', level: 'info',    actor: 'Aria Sharma', target: 'Email Campaigns',details: 'Feature disabled for staff role',       timestamp: '2024-04-22T09:45:00Z', ip: '10.0.0.5' },
  { id: 'l5',  action: 'reject',         level: 'warning', actor: 'Maya Patel',  target: 'Chic Cuts',     details: 'Salon rejected: incomplete KYC',        timestamp: '2024-04-22T10:12:18Z', ip: '203.0.113.10' },
  { id: 'l6',  action: 'create',         level: 'success', actor: 'Sam Wu',      target: 'User: Jake Rivera','details':'New staff account created',         timestamp: '2024-04-22T10:30:55Z', ip: '10.0.0.8' },
  { id: 'l7',  action: 'update',         level: 'info',    actor: 'Priya Nair',  target: 'Aura Wellness', details: 'Salon plan upgraded to Pro',            timestamp: '2024-04-22T11:00:00Z', ip: '10.0.0.12' },
  { id: 'l8',  action: 'logout',         level: 'info',    actor: 'Jake Rivera', target: 'System',        details: 'User logged out',                      timestamp: '2024-04-22T11:45:00Z', ip: '10.0.0.6' },
  { id: 'l9',  action: 'delete',         level: 'error',   actor: 'Maya Patel',  target: 'User: Nina Kapoor','details':'Account deletion requested by user',  timestamp: '2024-04-22T12:00:00Z', ip: '203.0.113.10' },
  { id: 'l10', action: 'login',          level: 'info',    actor: 'Carlos Diaz', target: 'System',        details: 'Regular user login',                   timestamp: '2024-04-22T12:15:00Z', ip: '192.168.1.20' },
];

export const mockTickets: ServiceTicket[] = [
  { id: 'tk1', salonName: 'Luxe & Co.',     issue: 'Booking sync not working',          status: 'pending',     priority: 'high',   assignedStaff: null,          createdAt: '2024-04-22T07:30:00Z', updatedAt: '2024-04-22T07:30:00Z', description: 'Bookings made on app are not syncing with the salon dashboard. Customers are double-booked.' },
  { id: 'tk2', salonName: 'Glam Studio',    issue: 'Payment gateway error on checkout', status: 'in_progress', priority: 'high',   assignedStaff: 'Jake Rivera',  createdAt: '2024-04-21T14:00:00Z', updatedAt: '2024-04-22T09:00:00Z', description: 'Payment fails after card verification step. Error code: PG_502 returned intermittently.' },
  { id: 'tk3', salonName: 'Bliss Parlour',  issue: 'Staff schedule not saving',          status: 'resolved',    priority: 'medium', assignedStaff: 'Tom Beckett',  createdAt: '2024-04-20T10:00:00Z', updatedAt: '2024-04-21T16:00:00Z', description: 'When staff shift is updated, the changes revert after page reload. Database write issue suspected.' },
  { id: 'tk4', salonName: 'Aura Wellness',  issue: 'SMS reminders not being sent',       status: 'pending',     priority: 'medium', assignedStaff: null,          createdAt: '2024-04-22T08:45:00Z', updatedAt: '2024-04-22T08:45:00Z', description: 'Appointment reminders via SMS are not reaching customers since April 20th.' },
  { id: 'tk5', salonName: 'Radiance Salon', issue: 'Invoice PDF generation broken',      status: 'in_progress', priority: 'low',    assignedStaff: 'Jake Rivera',  createdAt: '2024-04-21T11:30:00Z', updatedAt: '2024-04-22T10:00:00Z', description: 'Invoice PDF shows blank template without line items when downloaded.' },
  { id: 'tk6', salonName: 'Chic Cuts',      issue: 'Login OTP not received',             status: 'pending',     priority: 'high',   assignedStaff: null,          createdAt: '2024-04-22T11:00:00Z', updatedAt: '2024-04-22T11:00:00Z', description: 'Owner is unable to login as OTP is not being delivered to registered number.' },
  { id: 'tk7', salonName: 'Luxe & Co.',     issue: 'Revenue report incorrect totals',    status: 'resolved',    priority: 'low',    assignedStaff: 'Tom Beckett',  createdAt: '2024-04-19T09:00:00Z', updatedAt: '2024-04-20T14:00:00Z', description: 'Monthly revenue report shows wrong totals. Refunded transactions included in total.' },
];

export const mockSupportStaff: SupportStaff[] = [
  { id: 'ss1', name: 'Jake Rivera',  avatar: 'JR', status: 'busy',   assignedTickets: 2, specialization: 'Payments & Billing'   },
  { id: 'ss2', name: 'Tom Beckett',  avatar: 'TB', status: 'active', assignedTickets: 0, specialization: 'Platform & Technical'  },
  { id: 'ss3', name: 'Priya Nair',   avatar: 'PN', status: 'active', assignedTickets: 0, specialization: 'Integrations & Sync'   },
  { id: 'ss4', name: 'Carlos Diaz',  avatar: 'CD', status: 'busy',   assignedTickets: 1, specialization: 'SMS & Notifications'   },
];

export const mockRegisteredUsers: RegisteredUser[] = [
  { mobile: '9876543210', name: 'Aria Sharma',  email: 'aria@salonx.io',    salonName: 'Luxe & Co.',    joinedAt: '2024-01-15', status: 'active'  },
  { mobile: '8765432109', name: 'Sam Wu',       email: 'sam.wu@bizx.com',   salonName: 'Glam Studio',   joinedAt: '2024-02-03', status: 'active'  },
  { mobile: '7654321098', name: 'Nina Kapoor',  email: 'nina@kapoor.in',    salonName: 'Bliss Parlour', joinedAt: '2024-02-20', status: 'pending' },
  { mobile: '6543210987', name: 'Priya Nair',   email: 'priya@nairsalon.in',salonName: 'Aura Wellness', joinedAt: '2024-03-05', status: 'active'  },
  { mobile: '9988776655', name: 'Zara Ahmed',   email: 'zara@glamour.ae',   salonName: 'Radiance Salon',joinedAt: '2024-04-12', status: 'pending' },
];

export const mockWeeklySummary = [
  { day: 'Sun', bookings: 42,  revenue: 6800  },
  { day: 'Mon', bookings: 78,  revenue: 12400 },
  { day: 'Tue', bookings: 95,  revenue: 15200 },
  { day: 'Wed', bookings: 112, revenue: 18600 },
  { day: 'Thu', bookings: 88,  revenue: 14100 },
  { day: 'Fri', bookings: 134, revenue: 21800 },
  { day: 'Sat', bookings: 156, revenue: 25300 },
];
