import React from 'react';

type Props = {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: string;
  animate?: boolean;
};

const EmptyState: React.FC<Props> = ({ 
  title, 
  subtitle, 
  action, 
  icon = 'bi-inbox',
  animate = true 
}) => (
  <div className={`empty-state-container ${animate ? 'empty-state-animated' : ''}`}>
    <div className="empty-state-illustration">
      <div className="empty-state-icon-wrapper">
        <div className="empty-state-icon-bg"></div>
        <div className="empty-state-icon">
          <i className={`bi ${icon}`}></i>
        </div>
      </div>
      <div className="empty-state-particles">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
    
    <div className="empty-state-content">
      <h5 className="empty-state-title">{title}</h5>
      {subtitle && <p className="empty-state-subtitle">{subtitle}</p>}
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  </div>
);

export default EmptyState;