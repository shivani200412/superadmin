import React, { useState } from 'react';
import { Plus, Copy, Trash2, Eye, EyeOff, CheckCircle } from 'lucide-react';
import styles from './SuperAdminApiKeys.module.scss';

const KEYS = [
  { id:'1', name:'Production API',   key:'sk_live_Kf9mX2pQrT8...vLn4',  created:'Jan 15, 2024', lastUsed:'Today',        status:'active'  },
  { id:'2', name:'Staging API',      key:'sk_test_Bx3nY7qZmW1...rKp8',  created:'Feb 2, 2024',  lastUsed:'2 days ago',   status:'active'  },
  { id:'3', name:'Analytics SDK',    key:'sk_live_Hc8oP5tVeN3...sMj6',  created:'Mar 20, 2024', lastUsed:'1 week ago',   status:'active'  },
  { id:'4', name:'Webhooks Key',     key:'sk_live_Dn4lA9wUiR7...tBk2',  created:'Apr 10, 2024', lastUsed:'1 month ago',  status:'inactive'},
  { id:'5', name:'Mobile App Key',   key:'sk_live_Gp2mQ6sXjF0...yWo9',  created:'May 1, 2024',  lastUsed:'Yesterday',    status:'active'  },
];

const SuperAdminApiKeys: React.FC = () => {
  const [visible, setVisible] = useState<string | null>(null);
  const [copied, setCopied]   = useState<string | null>(null);

  const copy = (id: string, key: string) => {
    navigator.clipboard.writeText(key).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>API Keys</h1>
          <p className={styles.subtitle}>Manage API access keys for integrations</p>
        </div>
        <button className={styles.addBtn}><Plus size={15} /> Create API Key</button>
      </div>

      {/* Warning */}
      <div className={styles.warning}>
        ⚠️ Never share your API keys publicly. Treat them like passwords.
      </div>

      {/* Summary */}
      <div className={styles.summaryRow}>
        {[{ label:'Total Keys', val: KEYS.length, color:'#7c4dff' }, { label:'Active', val: KEYS.filter(k=>k.status==='active').length, color:'#10b981' }, { label:'Inactive', val: KEYS.filter(k=>k.status==='inactive').length, color:'#f97316' }].map(s => (
          <div key={s.label} className={styles.summaryCard}>
            <div className={styles.summaryVal} style={{ color: s.color }}>{s.val}</div>
            <div className={styles.summaryLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className={styles.keyList}>
        {KEYS.map(k => (
          <div key={k.id} className={styles.keyCard}>
            <div className={styles.keyTop}>
              <div>
                <div className={styles.keyName}>{k.name}</div>
                <div className={styles.keyMeta}>Created {k.created} · Last used {k.lastUsed}</div>
              </div>
              <span className={`${styles.statusBadge} ${k.status === 'active' ? styles.active : styles.inactive}`}>
                {k.status}
              </span>
            </div>
            <div className={styles.keyRow}>
              <code className={styles.keyValue}>
                {visible === k.id ? 'sk_live_Kf9mX2pQrT8vLn4_DEMO_ONLY' : k.key}
              </code>
              <div className={styles.keyActions}>
                <button className={styles.iconBtn} onClick={() => setVisible(v => v === k.id ? null : k.id)} title="Toggle visibility">
                  {visible === k.id ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
                <button className={`${styles.iconBtn} ${copied === k.id ? styles.copied : ''}`} onClick={() => copy(k.id, k.key)} title="Copy">
                  {copied === k.id ? <CheckCircle size={15} /> : <Copy size={15} />}
                </button>
                <button className={`${styles.iconBtn} ${styles.danger}`} title="Revoke key">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuperAdminApiKeys;
