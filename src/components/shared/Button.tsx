import React from 'react';
import { cls } from '../../utils/helpers';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  iconPosition?: 'left' | 'right';
  pulse?: boolean;
}

const Button: React.FC<Props> = ({
  children,
  loading,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  pulse,
  className,
  disabled,
  ...rest
}) => {
  return (
    <button
      {...rest}
      disabled={loading || disabled}
      className={cls(
        'btn-custom',
        `btn-${variant}`,
        `btn-${size}`,
        loading && 'btn-loading',
        pulse && 'btn-pulse',
        disabled && 'btn-disabled',
        className
      )}
    >
      <span className="btn-content">
        {loading && (
          <span className="btn-spinner">
            <span></span>
            <span></span>
            <span></span>
          </span>
        )}
        {!loading && icon && iconPosition === 'left' && (
          <i className={`bi ${icon} btn-icon-left`}></i>
        )}
        <span className="btn-text">{children}</span>
        {!loading && icon && iconPosition === 'right' && (
          <i className={`bi ${icon} btn-icon-right`}></i>
        )}
      </span>
      <span className="btn-bg"></span>
      <span className="btn-glow"></span>
    </button>
  );
};

export default Button;