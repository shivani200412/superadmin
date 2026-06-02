import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import styles from './SuperAdminCategories.module.scss';

const CATS = [
  { id: '1',  name: 'Hair Services',       icon: '✂️',  services: 48,  status: 'active',   color: '#7c4dff', desc: 'Cuts, coloring, styling & treatments'    },
  { id: '2',  name: 'Nail Care',           icon: '💅',  services: 32,  status: 'active',   color: '#ec4899', desc: 'Manicure, pedicure & nail art'            },
  { id: '3',  name: 'Skin Care',           icon: '🧖',  services: 27,  status: 'active',   color: '#10b981', desc: 'Facials, peels & skin treatments'         },
  { id: '4',  name: 'Massage & Body',      icon: '💆',  services: 21,  status: 'active',   color: '#3b82f6', desc: 'Relaxing & therapeutic body massage'      },
  { id: '5',  name: 'Makeup & Beauty',     icon: '💄',  services: 18,  status: 'active',   color: '#f97316', desc: 'Bridal, party & everyday makeup'          },
  { id: '6',  name: 'Waxing & Threading',  icon: '🪡',  services: 15,  status: 'active',   color: '#f59e0b', desc: 'Full body waxing & threading services'    },
  { id: '7',  name: "Men's Grooming",      icon: '🪒',  services: 14,  status: 'active',   color: '#0ea5e9', desc: 'Beard trim, shave & hair styling for men' },
  { id: '8',  name: 'Bridal Packages',     icon: '👰',  services: 10,  status: 'active',   color: '#d946ef', desc: 'Complete wedding day beauty packages'     },
  { id: '9',  name: 'Spa Treatments',      icon: '🛁',  services: 12,  status: 'active',   color: '#14b8a6', desc: 'Body wraps, scrubs & luxury spa rituals'  },
  { id: '10', name: 'Eye & Brow',          icon: '👁️',  services: 9,   status: 'active',   color: '#8b5cf6', desc: 'Brow shaping, lash lifts & extensions'    },
  { id: '11', name: 'Hair Extensions',     icon: '🦱',  services: 7,   status: 'inactive', color: '#ef4444', desc: 'Clip-in, tape & keratin extensions'       },
  { id: '12', name: 'Tanning & Glow',      icon: '🌞',  services: 5,   status: 'inactive', color: '#f97316', desc: 'Spray tan & sunbed sessions'              },
];

const SuperAdminCategories: React.FC = () => {
  const [query, setQuery] = useState('');
  const list = CATS.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Service Categories</h1>
          <p className={styles.subtitle}>{CATS.length} salon service categories configured</p>
        </div>
        <button className={styles.addBtn}><Plus size={15} /> Add Category</button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon} />
          <input className={styles.search} placeholder="Search salon categories..." value={query} onChange={e => setQuery(e.target.value)} />
        </div>
      </div>

      <div className={styles.grid}>
        {list.map(cat => (
          <div key={cat.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.catIcon} style={{ background: `${cat.color}15` }}>{cat.icon}</div>
              <span className={`${styles.statusBadge} ${cat.status === 'active' ? styles.active : styles.inactive}`}>
                {cat.status}
              </span>
            </div>
            <div className={styles.catName}>{cat.name}</div>
            <div className={styles.catDesc}>{cat.desc}</div>
            <div className={styles.catCount}>{cat.services} services</div>
            <div className={styles.cardActions}>
              <button className={styles.editBtn}><Pencil size={14} /> Edit</button>
              <button className={styles.deleteBtn}><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
        {/* Add new card */}
        <button className={styles.addCard}>
          <Plus size={24} />
          <span>Add Category</span>
        </button>
      </div>
    </div>
  );
};

export default SuperAdminCategories;
