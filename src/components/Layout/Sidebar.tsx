import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const SidebarContent: React.FC<{ pathname: string }> = ({ pathname }) => {
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);

  return (
    <>
      {/* ===== Sidebar Header ===== */}
      <div className="sidebar-header p-4 border-bottom border-light">
        <div className="d-flex align-items-center gap-3 mb-2">
          <div className="sidebar-icon-wrapper">
            <i className="bi bi-briefcase-fill" />
          </div>
          <div>
            <div className="fw-bold text-dark">CaseFlow AI</div>
            <small className="text-muted opacity-75">
              Manage your workflows
            </small>
          </div>
        </div>
      </div>

      {/* ===== Placeholder Content ===== */}
      <div className="flex-grow-1 p-4 text-center text-muted">
        <i className="bi bi-inboxes fs-1 mb-3 d-block"></i>
        <p>No case list shown here.</p>
        <small className="opacity-75">
          Use the dashboard or search to explore your cases.
        </small>
      </div>

      {/* ===== Sidebar Footer ===== */}
      <div className="sidebar-footer p-4 border-top border-light mt-auto">
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="text-muted mb-0">Quick Actions</h6>
          <span className="text-muted small opacity-75">Tools</span>
        </div>

        <div className="quick-actions d-flex justify-content-around mt-3">
          {/* ➕ Placeholder for New Case */}
          <button
            className="quick-action-btn"
            title="Create New Case"
            onClick={() => alert('Create Case feature coming soon!')}
          >
            <i className="bi bi-plus-lg"></i>
          </button>

          {/* 🔍 Search Cases */}
          <button
            className="quick-action-btn"
            title="Search Cases"
            onClick={() => navigate('/search')}
          >
            <i className="bi bi-search"></i>
          </button>

          {/* ⚙️ Filter (optional local toggle) */}
          <button
            className="quick-action-btn"
            title="Filter Cases"
            onClick={() => setShowFilters(!showFilters)}
          >
            <i className="bi bi-filter"></i>
          </button>
        </div>

        {/* ===== Optional Filter Section ===== */}
        {showFilters && (
          <div className="mt-3 p-2 bg-light rounded-3 small">
            <div className="fw-semibold mb-2">Filter Options</div>
            <p className="text-muted small mb-0">
              Filtering not available — backend integration disabled.
            </p>
          </div>
        )}

        {/* ===== Shortcut to Documents Section ===== */}
        <div className="mt-4">
          <button
            className="btn btn-primary-gradient w-100 py-3 d-flex justify-content-center align-items-center"
            onClick={() => navigate('/documents')}
          >
            <i className="bi bi-cloud-upload me-2"></i>
            Upload Documents
          </button>
        </div>
      </div>
    </>
  );
};

const Sidebar: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="sidebar-desktop d-none d-lg-flex flex-column">
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Mobile Sidebar */}
      <div
        className="offcanvas offcanvas-start sidebar-mobile"
        tabIndex={-1}
        id="appSidebar"
        aria-labelledby="appSidebarLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="appSidebarLabel">
            <i className="bi bi-briefcase-fill me-2 text-primary"></i>
            CaseFlow AI
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body p-0">
          <SidebarContent pathname={pathname} />
        </div>
      </div>
    </>
  );
};

export default Sidebar;
