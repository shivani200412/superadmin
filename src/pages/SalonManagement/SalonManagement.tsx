import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppDispatch';
import { setSelectedSalon, updateSalonStatus } from '../../features/salons/salonsSlice';
import Table, { type TableColumn } from '../../components/common/Table';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import type { Salon } from '../../types';
import styles from './SalonManagement.module.scss';

const SalonManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { list, selectedSalon } = useAppSelector(s => s.salons);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredSalons = list.filter(s => {
    if (activeFilter === 'All') return true;
    return s.status.toLowerCase() === activeFilter.toLowerCase();
  });

  const columns: TableColumn<Salon>[] = [
    {
      key: 'salon',
      label: 'Salon',
      render: (s) => (
        <div className={styles.userMeta}>
          <span className={styles.userName}>{s.name}</span>
          <span className={styles.userEmail}>Owner: {s.owner}</span>
        </div>
      )
    },
    { key: 'city', label: 'Location' },
    { key: 'bookings', label: 'Bookings' },
    { 
      key: 'revenue', 
      label: 'Revenue',
      render: (s) => `₹${(s.revenue / 100000).toFixed(1)}L`
    },
    {
      key: 'status',
      label: 'Status',
      render: (s) => (
        <span className={`${styles.statusBadge} ${styles[`st-${s.status}`]}`}>
          {s.status}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (s) => (
        <div className={styles.actionGroup}>
          {s.status === 'pending' && (
            <>
              <Button size="sm" variant="success" onClick={() => dispatch(updateSalonStatus({ id: s.id, status: 'approved' }))}>Approve</Button>
              <Button size="sm" variant="danger" onClick={() => dispatch(updateSalonStatus({ id: s.id, status: 'rejected' }))}>Reject</Button>
            </>
          )}
          {s.status === 'approved' && (
            <Button size="sm" variant="danger" onClick={() => dispatch(updateSalonStatus({ id: s.id, status: 'rejected' }))}>Suspend</Button>
          )}
          <Button size="sm" variant="ghost" onClick={() => dispatch(setSelectedSalon(s))}>View</Button>
        </div>
      )
    }
  ];

  const chips = ['All', 'Approved', 'Pending', 'Rejected'];

  return (
    <div className="page-enter">
      <div className={styles.header}>
        <h2 className={styles.title}>Salon Management</h2>
        <p className={styles.subtitle}>Approve new salons and monitor business performance.</p>
      </div>

      <div className={styles.filterRow}>
        <div className={styles.chips}>
          {chips.map(chip => (
            <button 
              key={chip} 
              className={`${styles.chip} ${activeFilter === chip ? styles.active : ''}`}
              onClick={() => setActiveFilter(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.tableCard}>
        <Table 
          columns={columns} 
          data={filteredSalons} 
          keyExtractor={(s) => s.id} 
        />
      </div>

      {selectedSalon && (
        <Modal 
          isOpen={!!selectedSalon} 
          onClose={() => dispatch(setSelectedSalon(null))}
          title={selectedSalon.name}
        >
          <div className={styles.modalContent}>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}><label>Owner</label><p>{selectedSalon.owner}</p></div>
              <div className={styles.detailItem}><label>Phone</label><p>{selectedSalon.phone}</p></div>
              <div className={styles.detailItem}><label>Location</label><p>{selectedSalon.city}, {selectedSalon.address}</p></div>
              <div className={styles.detailItem}><label>Status</label><span className={`${styles.statusBadge} ${styles[`st-${selectedSalon.status}`]}`}>{selectedSalon.status}</span></div>
              <div className={styles.detailItem}><label>Plan</label><p className={styles.planName}>{selectedSalon.plan}</p></div>
              <div className={styles.detailItem}><label>Performance</label><p>{selectedSalon.bookings} Bookings</p></div>
            </div>
            <div className={styles.servicesSection}>
              <label>Services Offered</label>
              <div className={styles.tags}>
                {selectedSalon.services.map(ser => <span key={ser} className={styles.tag}>{ser}</span>)}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SalonManagement;
