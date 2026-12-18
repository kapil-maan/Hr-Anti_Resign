import React from 'react';

/** Compact metric presentation for dashboards and future detail pages. */
export function MetricCard({ label, value, icon: Icon, description }) {
  return (
    <div className="card metric">
      {Icon && <div className="metricIcon"><Icon size={20} /></div>}
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{description}</small>
    </div>
  );
}
