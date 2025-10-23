import React from 'react';

type Props = { 
  text?: string; 
  fullscreen?: boolean; 
  className?: string;
  variant?: 'default' | 'dots' | 'pulse' | 'orbit';
};

const Loader: React.FC<Props> = ({ 
  text = 'Loading…', 
  fullscreen, 
  className,
  variant = 'default'
}) => {
  const renderLoader = () => {
    switch (variant) {
      case 'dots':
        return (
          <div className="loader-dots">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        );
      case 'pulse':
        return (
          <div className="loader-pulse">
            <div></div>
            <div></div>
          </div>
        );
      case 'orbit':
        return (
          <div className="loader-orbit">
            <div></div>
            <div></div>
            <div></div>
          </div>
        );
      default:
        return (
          <div className="loader-default">
            <div className="loader-spinner"></div>
          </div>
        );
    }
  };

  const content = (
    <div className={`loader-container ${className ?? ''}`}>
      {renderLoader()}
      {text && <div className="loader-text">{text}</div>}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="loader-fullscreen">
        <div className="loader-backdrop"></div>
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;