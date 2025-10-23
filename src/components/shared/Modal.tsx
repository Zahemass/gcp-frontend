import React, { useEffect } from 'react';

interface Props {
  title: string;
  show: boolean;
  onClose: () => void;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  centered?: boolean;
}

const Modal: React.FC<React.PropsWithChildren<Props>> = ({
  title,
  show,
  onClose,
  footer,
  children,
  size = 'lg',
  centered = true,
}) => {
  useEffect(() => {
    if (show) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [show]);

  if (!show) return null;

  return (
    <div className="modal-custom-wrapper">
      <div 
        className="modal-backdrop-custom"
        onClick={onClose}
      ></div>
      
      <div className={`modal-custom modal-${size} ${centered ? 'modal-centered' : ''}`}>
        <div className="modal-content-custom">
          <div className="modal-header-custom">
            <div className="modal-header-decoration"></div>
            <h5 className="modal-title-custom">
              <span className="modal-title-icon">
                <i className="bi bi-layers"></i>
              </span>
              {title}
            </h5>
            <button 
              className="modal-close-btn"
              onClick={onClose}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          
          <div className="modal-body-custom">
            {children}
          </div>
          
          {footer && (
            <div className="modal-footer-custom">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;