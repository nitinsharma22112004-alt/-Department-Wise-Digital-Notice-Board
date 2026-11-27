import React from 'react';

export default function StatCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  color = '#2563eb', 
  trend 
}) {
  return (
    <div className="saas-stat-card">
      <div className="stat-card-inner">
        <div>
          <span className="stat-card-title">{title}</span>
          <h3 className="stat-card-value">{value}</h3>
          {subtitle && <p className="stat-card-subtitle">{subtitle}</p>}
          {trend && (
            <span className={`stat-trend-tag ${trend.isPositive ? 'trend-up' : 'trend-neutral'}`}>
              {trend.text}
            </span>
          )}
        </div>
        {Icon && (
          <div 
            className="stat-icon-wrapper"
            style={{ 
              backgroundColor: `${color}15`, 
              color: color 
            }}
          >
            <Icon size={24} strokeWidth={2.2} />
          </div>
        )}
      </div>
    </div>
  );
}
