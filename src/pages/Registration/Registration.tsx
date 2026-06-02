import React, { useState } from 'react';
import { mockRegisteredUsers, mockWeeklySummary } from '../../data/mockData';
import type { VerificationStatus, RegisteredUser } from '../../types';
import {
  Phone, Search, CheckCircle, XCircle, Clock, User,
  TrendingUp, Calendar, RefreshCw,
} from 'lucide-react';
import styles from './Registration.module.scss';

// ─── Verification Panel ───────────────────────────────────────────────────────

const VerificationPanel: React.FC = () => {
  const [mobile, setMobile]     = useState('');
  const [status, setStatus]     = useState<VerificationStatus>('idle');
  const [result, setResult]     = useState<RegisteredUser | null>(null);

  const handleFetch = () => {
    if (!mobile.trim()) return;
    setStatus('loading');
    setResult(null);

    setTimeout(() => {
      const found = mockRegisteredUsers.find(u => u.mobile === mobile.trim());
      if (found) {
        setResult(found);
        setStatus('verified');
      } else {
        setStatus('not_found');
      }
    }, 900);
  };

  const handleReset = () => { setMobile(''); setStatus('idle'); setResult(null); };

  return (
    <div className={styles.verifyCard}>
      <div className={styles.verifyHeader}>
        <div className={styles.verifyIcon}><Phone size={18} /></div>
        <div>
          <h2 className={styles.verifyTitle}>Mobile Verification</h2>
          <p className={styles.verifySubtitle}>Look up a salon owner by registered mobile number</p>
        </div>
      </div>

      {/* Input Row */}
      <div className={styles.inputRow}>
        <div className={styles.mobileInputWrap}>
          <span className={styles.countryCode}>+91</span>
          <input
            type="tel"
            placeholder="Enter 10-digit mobile number"
            value={mobile}
            maxLength={10}
            onChange={e => { setMobile(e.target.value.replace(/\D/g, '')); setStatus('idle'); setResult(null); }}
            onKeyDown={e => e.key === 'Enter' && handleFetch()}
            className={styles.mobileInput}
          />
        </div>
        <button
          className={styles.fetchBtn}
          onClick={handleFetch}
          disabled={mobile.length < 10 || status === 'loading'}
        >
          {status === 'loading' ? <RefreshCw size={14} className={styles.spin} /> : <Search size={14} />}
          {status === 'loading' ? 'Fetching…' : 'Fetch Details'}
        </button>
        {status !== 'idle' && (
          <button className={styles.resetBtn} onClick={handleReset}>Reset</button>
        )}
      </div>

      {/* States */}
      {status === 'loading' && (
        <div className={styles.loadingState}>
          <div className={styles.loadingDots}>
            <span /><span /><span />
          </div>
          <p>Checking database…</p>
        </div>
      )}

      {status === 'not_found' && (
        <div className={styles.notFoundState}>
          <XCircle size={28} />
          <div>
            <p className={styles.stateTitle}>Number Not Registered</p>
            <p className={styles.stateDesc}>+91 {mobile} is not linked to any salon account in the system.</p>
          </div>
        </div>
      )}

      {status === 'verified' && result && (
        <div className={styles.resultCard}>
          <div className={styles.resultHeader}>
            <div className={styles.resultAvatar}>
              {result.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className={styles.resultName}>{result.name}</p>
              <span className={`${styles.verifiedBadge} ${result.status === 'active' ? styles.badgeVerified : result.status === 'pending' ? styles.badgePending : styles.badgeBlocked}`}>
                {result.status === 'active' ? <CheckCircle size={11} /> : result.status === 'pending' ? <Clock size={11} /> : <XCircle size={11} />}
                {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
              </span>
            </div>
          </div>

          <div className={styles.resultGrid}>
            {[
              { label: 'Mobile',      value: `+91 ${result.mobile}` },
              { label: 'Email',       value: result.email            },
              { label: 'Salon',       value: result.salonName        },
              { label: 'Joined',      value: new Date(result.joinedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) },
            ].map(({ label, value }) => (
              <div key={label} className={styles.resultField}>
                <p className={styles.fieldLabel}>{label}</p>
                <p className={styles.fieldValue}>{value}</p>
              </div>
            ))}
          </div>

          {result.status === 'pending' && (
            <div className={styles.pendingAlert}>
              <Clock size={14} />
              This account is pending approval. Verification documents may be incomplete.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ─── Weekly Summary ───────────────────────────────────────────────────────────

const WeeklySummary: React.FC = () => {
  const maxBookings = Math.max(...mockWeeklySummary.map(d => d.bookings));
  const totalBookings = mockWeeklySummary.reduce((s, d) => s + d.bookings, 0);
  const totalRevenue  = mockWeeklySummary.reduce((s, d) => s + d.revenue,  0);

  return (
    <div className={styles.summaryCard}>
      <div className={styles.summaryHeader}>
        <div>
          <h2 className={styles.summaryTitle}>Weekly Overview</h2>
          <p className={styles.summarySubtitle}>Booking activity across the last 7 days</p>
        </div>
        <div className={styles.summaryStats}>
          <div className={styles.summaryStat}>
            <span className={styles.summaryStatValue}>{totalBookings.toLocaleString()}</span>
            <span className={styles.summaryStatLabel}>Bookings</span>
          </div>
          <div className={styles.summaryStat}>
            <span className={styles.summaryStatValue}>₹{(totalRevenue / 1000).toFixed(0)}k</span>
            <span className={styles.summaryStatLabel}>Revenue</span>
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className={styles.chartArea}>
        {mockWeeklySummary.map(({ day, bookings, revenue }) => {
          const heightPct = Math.round((bookings / maxBookings) * 100);
          return (
            <div key={day} className={styles.chartColumn}>
              <div className={styles.barWrap}>
                <div className={styles.barTooltip}>
                  <p>{bookings} bookings</p>
                  <p>₹{(revenue / 1000).toFixed(1)}k</p>
                </div>
                <div
                  className={styles.bar}
                  style={{ height: `${Math.max(heightPct, 8)}%` }}
                />
              </div>
              <span className={styles.dayLabel}>{day}</span>
              <span className={styles.bookingCount}>{bookings}</span>
            </div>
          );
        })}
      </div>

      <div className={styles.chartLegend}>
        <span className={styles.legendDot} />
        <span className={styles.legendText}>Daily Bookings</span>
        <TrendingUp size={12} className={styles.trendIcon} />
        <span className={styles.trendText}>+18% vs last week</span>
      </div>
    </div>
  );
};

// ─── Registered Users List ────────────────────────────────────────────────────

const RegisteredList: React.FC = () => (
  <div className={styles.listCard}>
    <div className={styles.cardHeader}>
      <h2 className={styles.cardTitle}>Recent Registrations</h2>
      <span className={styles.cardCount}>{mockRegisteredUsers.length} users</span>
    </div>
    <div className={styles.listBody}>
      {mockRegisteredUsers.map(user => (
        <div key={user.mobile} className={styles.listItem}>
          <div className={styles.listAvatar}>
            {user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div className={styles.listMeta}>
            <p className={styles.listName}>{user.name}</p>
            <p className={styles.listSalon}><User size={10} /> {user.salonName}</p>
          </div>
          <div className={styles.listRight}>
            <span className={`${styles.listStatus} ${user.status === 'active' ? styles.statusActive : user.status === 'pending' ? styles.statusPending : styles.statusBlocked}`}>
              {user.status}
            </span>
            <p className={styles.listMobile}>+91 {user.mobile}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────

const Registration: React.FC = () => (
  <div className="page-enter">
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Registration & Verification</h1>
          <p className={styles.pageSubtitle}>Verify salon owners by mobile number and view weekly booking summary</p>
        </div>
        <div className={styles.headerBadge}>
          <Calendar size={13} />
          <span>Week of Apr 22, 2024</span>
        </div>
      </div>

      <div className={styles.topRow}>
        <VerificationPanel />
        <RegisteredList />
      </div>

      <WeeklySummary />
    </div>
  </div>
);

export default Registration;
