import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { APP_NAME } from '../../utils/constants';
import { useCaseContext } from '../../context/CaseContext';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNewCaseModal, setShowNewCaseModal] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const { addCase } = useCaseContext();
  const navigate = useNavigate();

  const [newCase, setNewCase] = useState({
    title: '',
    status: 'Active',
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ✅ Updated: Backend-Compatible Case Creation
 // ✅ Updated: Backend-Compatible Case Creation
const handleCreateCase = async () => {
  if (!newCase.title.trim()) return;

  const statusMap: Record<string, 'active' | 'closed' | 'in_review'> = {
    Active: 'active',
    Closed: 'closed',
    Pending: 'in_review',
  };

  const payload = {
    case_number: `CASE-${Date.now()}`,
    title: newCase.title,
    description: `Auto-generated case for ${newCase.title}`,
    status: statusMap[newCase.status] || 'active',
  };

  try {
    await addCase(payload);
    console.log('✅ New case created successfully!');
  } catch (error) {
    console.error('❌ Failed to create case:', error);
  }

  setNewCase({ title: '', status: 'Active' });
  setShowNewCaseModal(false);
};


  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue('');
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className={`navbar navbar-expand-lg navbar-custom ${
          scrolled ? 'navbar-scrolled' : ''
        }`}
      >
        <div className="container-fluid px-4 py-2">
          {/* Brand */}
          <Link to="/" className="navbar-brand-wrapper">
            <div className="brand-logo-animated">
              <div className="brand-logo-outer">
                <div className="brand-logo-inner">
                  <i className="bi bi-layers-half"></i>
                </div>
              </div>
            </div>
            <div className="brand-text">
              <span className="brand-name">{APP_NAME}</span>
              <span className="brand-badge pulse-badge">Beta</span>
            </div>
          </Link>

          {/* Mobile Menu Toggle */}
          <div className="d-flex align-items-center gap-2 d-lg-none">
            <button
              className="mobile-menu-btn"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#appSidebar"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="collapse navbar-collapse" id="topnav">
            <ul className="navbar-nav mx-auto">
              {[
                { to: '/search', icon: 'bi-search', label: 'Search' },
                { to: '/documents', icon: 'bi-folder2', label: 'Documents' },
                { to: '/analysis', icon: 'bi-graph-up-arrow', label: 'Analysis' },
                { to: '/dashboard', icon: 'bi-grid-1x2', label: 'Dashboard' },
              ].map((item, index) => (
                <li
                  key={item.to}
                  className="nav-item"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <NavLink to={item.to} className="nav-link-custom">
                    <i className={`bi ${item.icon}`}></i>
                    <span>{item.label}</span>
                    <div className="nav-indicator"></div>
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Right Actions */}
            <div className="navbar-actions position-relative">
              {/* Quick Search */}
              <form
                onSubmit={handleSearchSubmit}
                className={`search-box ${searchFocused ? 'focused' : ''}`}
              >
                <i className="bi bi-search search-icon"></i>
                <input
                  type="text"
                  placeholder="Quick search..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
                <kbd className="search-shortcut">⌘K</kbd>
              </form>

              {/* Notifications */}
              <div className="position-relative">
                <button
                  className="notification-btn"
                  title="Notifications"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <i className="bi bi-bell"></i>
                  <span className="notification-dot"></span>
                </button>

                {showNotifications && (
                  <div
                    className="notification-dropdown position-absolute end-0 mt-2 bg-white shadow-lg rounded-3 p-3"
                    style={{ width: '260px', zIndex: 1000 }}
                  >
                    <h6 className="fw-semibold mb-2">Recent Updates</h6>
                    <ul className="list-unstyled mb-0">
                      <li className="small mb-2">
                        📄 <strong>Contract.pdf</strong> uploaded successfully.
                      </li>
                      <li className="small mb-2">
                        🤖 AI summary generated for <strong>Case #23</strong>.
                      </li>
                      <li className="small">
                        ⚠️ New contradiction detected in{' '}
                        <strong>SupplierX Case</strong>.
                      </li>
                    </ul>
                    <hr className="my-2" />
                    <button
                      className="btn btn-sm btn-light w-100"
                      onClick={() => setShowNotifications(false)}
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>

              {/* 🧩 Create Case Button */}
              <button
                className="upload-btn-fancy"
                onClick={() => setShowNewCaseModal(true)}
                title="Create New Case"
              >
                <i className="bi bi-plus-lg"></i>
                <span>Create Case</span>
              </button>

              {/* User Menu */}
              <div className="user-menu-wrapper">
                <button className="user-avatar-btn" title="User Menu">
                  <div className="user-avatar">
                    <i className="bi bi-person-circle"></i>
                  </div>
                  <i className="bi bi-chevron-down ms-1"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* 🧠 Create Case Modal */}
      {showNewCaseModal && (
        <div
          className="modal fade show d-block"
          tabIndex={-1}
          role="dialog"
          style={{ background: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="bi bi-folder-plus me-2 text-primary"></i>
                  Create New Case
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowNewCaseModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Case Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter case title"
                    value={newCase.title}
                    onChange={(e) =>
                      setNewCase({ ...newCase, title: e.target.value })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={newCase.status}
                    onChange={(e) =>
                      setNewCase({ ...newCase, status: e.target.value })
                    }
                  >
                    <option>Active</option>
                    <option>Closed</option>
                    <option>Pending</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowNewCaseModal(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleCreateCase}>
                  Create Case
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
