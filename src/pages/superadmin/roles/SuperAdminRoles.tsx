import React, { useState } from 'react';
import { Plus, Shield, Check } from 'lucide-react';
import styles from './SuperAdminRoles.module.scss';

const ALL_PERMS = ['View Users','Edit Users','Delete Users','View Admins','Manage Roles','View Reports','Edit Settings','Manage Backup','API Access','Audit Logs'];

const ROLES = [
  { id: '1', name: 'Super Admin', color: '#7c4dff', users: 1,   perms: ALL_PERMS,                                                                       desc: 'Full system access'          },
  { id: '2', name: 'Admin',       color: '#3b82f6', users: 156, perms: ['View Users','Edit Users','View Reports','Edit Settings'],                       desc: 'Administrative access'       },
  { id: '3', name: 'Manager',     color: '#10b981', users: 342, perms: ['View Users','View Reports'],                                                    desc: 'View and report access'      },
  { id: '4', name: 'Editor',      color: '#f97316', users: 89,  perms: ['View Users','Edit Users'],                                                      desc: 'Content editing access'      },
  { id: '5', name: 'Viewer',      color: '#64748b', users: 512, perms: ['View Users','View Reports'],                                                    desc: 'Read-only access'            },
  { id: '6', name: 'Support',     color: '#ef4444', users: 28,  perms: ['View Users','View Reports','API Access'],                                       desc: 'Support team access'         },
];

const SuperAdminRoles: React.FC = () => {
  const [selected, setSelected] = useState(ROLES[0]);
  const [perms, setPerms] = useState<Record<string, string[]>>(
    Object.fromEntries(ROLES.map(r => [r.id, r.perms]))
  );

  const toggle = (perm: string) => {
    setPerms(prev => {
      const cur = prev[selected.id] ?? [];
      return { ...prev, [selected.id]: cur.includes(perm) ? cur.filter(p => p !== perm) : [...cur, perm] };
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Roles & Permissions</h1>
          <p className={styles.subtitle}>Manage role-based access control</p>
        </div>
        <button className={styles.addBtn}><Plus size={15} /> Create Role</button>
      </div>

      <div className={styles.layout}>
        {/* Roles list */}
        <div className={styles.roleList}>
          {ROLES.map(role => (
            <button
              key={role.id}
              className={`${styles.roleCard} ${selected.id === role.id ? styles.active : ''}`}
              onClick={() => setSelected(role)}
            >
              <div className={styles.roleIcon} style={{ background: `${role.color}18`, color: role.color }}>
                <Shield size={18} />
              </div>
              <div className={styles.roleInfo}>
                <div className={styles.roleName}>{role.name}</div>
                <div className={styles.roleDesc}>{role.users} users · {role.desc}</div>
              </div>
              {selected.id === role.id && (
                <div className={styles.activeChevron} style={{ color: role.color }}>›</div>
              )}
            </button>
          ))}
        </div>

        {/* Permissions panel */}
        <div className={styles.permPanel}>
          <div className={styles.permHeader}>
            <div className={styles.roleIcon} style={{ background: `${selected.color}18`, color: selected.color }}>
              <Shield size={20} />
            </div>
            <div>
              <div className={styles.permTitle}>{selected.name} Permissions</div>
              <div className={styles.permSub}>{perms[selected.id]?.length ?? 0} of {ALL_PERMS.length} permissions enabled</div>
            </div>
          </div>

          <div className={styles.permGrid}>
            {ALL_PERMS.map(perm => {
              const enabled = (perms[selected.id] ?? []).includes(perm);
              return (
                <button
                  key={perm}
                  className={`${styles.permItem} ${enabled ? styles.enabled : ''}`}
                  onClick={() => toggle(perm)}
                  style={enabled ? { borderColor: selected.color, background: `${selected.color}08` } : {}}
                >
                  <div className={`${styles.checkbox} ${enabled ? styles.checked : ''}`} style={enabled ? { background: selected.color, borderColor: selected.color } : {}}>
                    {enabled && <Check size={11} />}
                  </div>
                  <span className={styles.permName}>{perm}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.permActions}>
            <button className={styles.cancelBtn} onClick={() => setPerms(prev => ({ ...prev, [selected.id]: selected.perms }))}>Reset</button>
            <button className={styles.saveBtn} style={{ background: selected.color }}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminRoles;
