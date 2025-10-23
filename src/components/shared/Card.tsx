import React from 'react';
import { cls } from '../../utils/helpers';

interface CardProps {
  className?: string;
  title?: string;
  subtitle?: string;
  right?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  variant?: 'default' | 'gradient' | 'glass' | 'elevated';
  animate?: boolean;
  icon?: string;
}

const Card: React.FC<CardProps> = ({ 
  className, 
  title, 
  subtitle,
  right, 
  actions, 
  children,
  variant = 'default',
  animate = true,
  icon
}) => {
  return (
    <div
      className={cls(
        'card-custom',
        `card-${variant}`,
        animate && 'card-animated',
        className
      )}
    >
      {(title || subtitle || right || actions) && (
        <div className="card-header-custom">
          <div className="card-header-content">
            {icon && (
              <div className="card-icon-wrapper">
                <i className={`bi ${icon}`}></i>
              </div>
            )}
            <div className="card-titles">
              {title && <h5 className="card-title-custom">{title}</h5>}
              {subtitle && <p className="card-subtitle-custom">{subtitle}</p>}
            </div>
          </div>
          <div className="card-actions-wrapper">
            {actions || right}
          </div>
        </div>
      )}
      <div className="card-body-custom">
        <div className="card-body-inner">
          {children}
        </div>
      </div>
      <div className="card-shine"></div>
    </div>
  );
};

export default Card;