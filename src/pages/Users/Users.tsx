import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppDispatch';
import { setSearchQuery, toggleUserStatus, changeUserRole } from '../../features/users/usersSlice';
import Input from '../../components/common/Input';
import Table, { type TableColumn } from '../../components/common/Table';
import Button from '../../components/common/Button';
import type { User, UserRole } from '../../types';
import styles from './Users.module.scss';

const Users: React.FC = () => {
  const dispatch = useAppDispatch();
  const { list, searchQuery } = useAppSelector(s => s.users);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredUsers = list.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = activeFilter === 'All' || 
                       (activeFilter === 'Admin' && u.role === 'admin') ||
                       (activeFilter === 'Staff' && u.role === 'staff') ||
                       (activeFilter === 'Customer' && u.role === 'user') ||
                       (activeFilter === 'Active' && u.status === 'active') ||
                       (activeFilter === 'Inactive' && u.status === 'inactive');
    return matchesSearch && matchesRole;
  });

  const columns: TableColumn<User>[] = [
    {
      key: 'user',
      label: 'User',
      render: (u) => (
        <div className={styles.userCell}>
          <div className={`${styles.avatar} ${styles[`avatar${u.id.length % 4}`]}`}>
            {u.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className={styles.userMeta}>
            <span className={styles.userName}>{u.name}</span>
            <span className={styles.userEmail}>{u.email}</span>
          </div>
        </div>
      )
    },
    {
      key: 'role',
      label: 'Role',
      render: (u) => (
        <select 
          className={styles.roleSelect} 
          value={u.role}
          onChange={(e) => dispatch(changeUserRole({ id: u.id, role: e.target.value as UserRole }))}
        >
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
          <option value="user">Customer</option>
        </select>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (u) => (
        <span className={`${styles.statusBadge} ${styles[`st-${u.status}`]}`}>
          {u.status}
        </span>
      )
    },
    {
      key: 'lastLogin',
      label: 'Last Login',
      render: (u) => <span className={styles.lastLogin}>{u.lastLogin || 'N/A'}</span>
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (u) => (
        <Button 
          variant={u.status === 'active' ? 'danger' : 'success'} 
          size="sm"
          onClick={() => dispatch(toggleUserStatus(u.id))}
          className={styles.actionBtn}
        >
          {u.status === 'active' ? 'Disable' : 'Enable'}
        </Button>
      )
    }
  ];

  const chips = ['All', 'Admin', 'Staff', 'Customer', 'Active', 'Inactive'];

  return (
    <div className="page-enter">
      <div className={styles.header}>
        <h2 className={styles.title}>User Management</h2>
        <p className={styles.subtitle}>Manage system users, permissions, and account status.</p>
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
        <div className={styles.search}>
          <Input 
            variant="search" 
            placeholder="Search by name or email..." 
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>
      </div>

      <div className={styles.tableCard}>
        <Table 
          columns={columns} 
          data={filteredUsers} 
          keyExtractor={(u) => u.id} 
        />
      </div>
    </div>
  );
};

export default Users;
