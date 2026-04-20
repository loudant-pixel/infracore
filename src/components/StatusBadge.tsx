import React from 'react';
import { AssetStatus } from '../types';

interface StatusBadgeProps {
  status: AssetStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const styles = {
    active: 'bg-green-100 text-green-800',
    decommissioned: 'bg-red-100 text-red-800',
    maintenance: 'bg-orange-100 text-orange-800',
    pending: 'bg-blue-100 text-blue-800',
  };

  const labels = {
    active: 'Aktiv',
    decommissioned: 'Avvecklad',
    maintenance: 'Underhåll',
    pending: 'Väntande',
  };

  return (
    <span className={`status-pill ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};
