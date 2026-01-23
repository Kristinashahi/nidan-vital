import React from 'react';
import { getBadgeClass } from '../utils/calculations';

const StatusBadge = ({ category, riskLevel }) => {
  const displayText = riskLevel || category;
  const badgeClass = getBadgeClass(displayText);

  return (
    <span className={`badge ${badgeClass}`}>
      {displayText}
    </span>
  );
};

export default StatusBadge;