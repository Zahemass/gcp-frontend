import React, { useState, useEffect } from 'react';

type Props = {
  message: string;
  onRetry?: () => void;
  compact?: boolean;
  autoHide?: boolean;
};

const ErrorAlert: React.FC<Props> = ({ 
  message, 
  onRetry, 
  compact,
  autoHide = false 
}) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (autoHide) {
      const interval = setInterval(() => {
        setProgress((prev) => Math.max(0, prev - 2));
      }, 100);

      const timer = setTimeout(() => {
        setVisible(false);
      }, 5000);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [autoHide]);

  if (!visible) return null;

  return (
    <div className={`error-alert-custom ${compact ? 'error-alert-compact' : ''}`}>
      <div className="error-alert-content">
        <div className="error-icon-wrapper">
          <div className="error-icon-pulse"></div>
          <i className="bi bi-exclamation-triangle-fill"></i>
        </div>
        
        <div className="error-text">
          <strong>Error</strong>
          <span>{message}</span>
        </div>

        <div className="error-actions">
          {onRetry && (
            <button 
              className="retry-btn"
              onClick={onRetry}
            >
              <i className="bi bi-arrow-clockwise"></i>
              <span>Retry</span>
            </button>
          )}
          
          <button 
            className="close-btn"
            onClick={() => setVisible(false)}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
      </div>
      
      {autoHide && (
        <div className="error-alert-progress">
          <div 
            className="error-alert-progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default ErrorAlert;