import React, { useState } from 'react';
import { Search, Plus, MoreVertical } from 'lucide-react';
import styles from './SuperAdminProducts.module.scss';

const PRODUCTS = [
  { id:'1',  name:'iPhone 15 Pro',      category:'Electronics', price:999,  stock:142, status:'active',   rating:4.8 },
  { id:'2',  name:'Nike Air Max',        category:'Sports',      price:89,   stock:56,  status:'active',   rating:4.6 },
  { id:'3',  name:'Levi\'s 501 Jeans',  category:'Clothing',    price:59,   stock:203, status:'active',   rating:4.5 },
  { id:'4',  name:'Coffee Table Oak',   category:'Home & Garden',price:249,  stock:18,  status:'active',   rating:4.7 },
  { id:'5',  name:'Atomic Habits',      category:'Books',        price:12,   stock:0,   status:'inactive', rating:4.9 },
  { id:'6',  name:'LEGO Star Wars',     category:'Toys',         price:79,   stock:34,  status:'active',   rating:4.8 },
  { id:'7',  name:'Face Serum SPF50',   category:'Beauty',       price:29,   stock:87,  status:'active',   rating:4.4 },
  { id:'8',  name:'Car Dash Cam',       category:'Automotive',   price:129,  stock:0,   status:'inactive', rating:4.2 },
  { id:'9',  name:'MacBook Air M3',     category:'Electronics',  price:1299, stock:23,  status:'active',   rating:4.9 },
  { id:'10', name:'Yoga Mat Pro',       category:'Sports',       price:45,   stock:114, status:'active',   rating:4.6 },
];

const CAT_COLOR: Record<string, string> = {
  Electronics: '#3b82f6', Sports: '#10b981', Clothing: '#ec4899',
  'Home & Garden': '#f97316', Books: '#8b5cf6', Toys: '#f59e0b',
  Beauty: '#ef4444', Automotive: '#64748b',
};

const SuperAdminProducts: React.FC = () => {
  const [query, setQuery] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const cats = ['all', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const list = PRODUCTS.filter(p => {
    const q = p.name.toLowerCase().includes(query.toLowerCase());
    const c = filterCat === 'all' || p.category === filterCat;
    return q && c;
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Products</h1>
          <p className={styles.subtitle}>{PRODUCTS.length} products across {cats.length - 1} categories</p>
        </div>
        <button className={styles.addBtn}><Plus size={15} /> Add Product</button>
      </div>

      {/* Summary */}
      <div className={styles.summaryRow}>
        {[{ label: 'Total', val: PRODUCTS.length, color: '#7c4dff' }, { label: 'Active', val: PRODUCTS.filter(p => p.status === 'active').length, color: '#10b981' }, { label: 'Out of Stock', val: PRODUCTS.filter(p => p.stock === 0).length, color: '#ef4444' }, { label: 'Categories', val: cats.length - 1, color: '#f97316' }].map(s => (
          <div key={s.label} className={styles.summaryCard}>
            <div className={styles.summaryVal} style={{ color: s.color }}>{s.val}</div>
            <div className={styles.summaryLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon} />
          <input className={styles.search} placeholder="Search products..." value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <select className={styles.catSelect} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          {cats.map(c => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>)}
        </select>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th>#</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {list.map((p, i) => (
              <tr key={p.id}>
                <td className={styles.dim}>{i + 1}</td>
                <td><div className={styles.prodName}>{p.name}</div></td>
                <td><span className={styles.catBadge} style={{ background: `${CAT_COLOR[p.category]}15`, color: CAT_COLOR[p.category] }}>{p.category}</span></td>
                <td className={styles.price}>${p.price.toLocaleString()}</td>
                <td>
                  <span className={`${styles.stockBadge} ${p.stock === 0 ? styles.outOfStock : ''}`}>
                    {p.stock === 0 ? 'Out of Stock' : `${p.stock} units`}
                  </span>
                </td>
                <td>
                  <div className={styles.ratingRow}>
                    <span className={styles.star}>★</span> {p.rating}
                  </div>
                </td>
                <td>
                  <span className={`${styles.statusBadge} ${p.status === 'active' ? styles.active : styles.inactive}`}>
                    {p.status}
                  </span>
                </td>
                <td><button className={styles.moreBtn}><MoreVertical size={14} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <div className={styles.empty}>No products found.</div>}
      </div>
    </div>
  );
};

export default SuperAdminProducts;
