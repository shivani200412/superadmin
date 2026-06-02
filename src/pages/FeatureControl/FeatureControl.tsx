import React from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppDispatch';
import { toggleFeatureRole } from '../../features/featureControl/featuresSlice';
import ToggleSwitch from '../../components/common/ToggleSwitch';
import Card from '../../components/common/Card';
import styles from './FeatureControl.module.scss';

const FeatureControl: React.FC = () => {
  const dispatch = useAppDispatch();
  const { list } = useAppSelector(s => s.features);

  const categories = Array.from(new Set(list.map(f => f.category)));

  return (
    <div className="page-enter">
      <div className={styles.header}>
        <h2 className={styles.title}>Feature Control</h2>
        <p className={styles.subtitle}>Toggle modules and features for different user levels.</p>
      </div>

      <div className={styles.container}>
        {categories.map(cat => (
          <div key={cat} className={styles.categoryBlock}>
            <h3 className={styles.categoryTitle}>📂 {cat}</h3>
            <Card className={styles.featureCard} padding="sm">
              {list.filter(f => f.category === cat).map(f => (
                <div key={f.id} className={styles.featureRow}>
                  <div className={styles.featureInfo}>
                    <h4>{f.name}</h4>
                    <p>{f.description}</p>
                  </div>
                  <div className={styles.controls}>
                    <div className={styles.toggleCell}>
                      <span>ADMIN</span>
                      <ToggleSwitch 
                        checked={f.enabledFor.includes('admin')} 
                        onChange={() => dispatch(toggleFeatureRole({ id: f.id, role: 'admin' }))}
                      />
                    </div>
                    <div className={styles.toggleCell}>
                      <span>STAFF</span>
                      <ToggleSwitch 
                        checked={f.enabledFor.includes('staff')} 
                        disabled={!f.enabledFor.includes('admin')}
                        onChange={() => dispatch(toggleFeatureRole({ id: f.id, role: 'staff' }))}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureControl;
