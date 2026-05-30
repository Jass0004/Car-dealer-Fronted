import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaCar, FaGauge, FaWarehouse, FaEnvelope, FaCalendarCheck, FaLock } from 'react-icons/fa6';
import { FaHome, FaSignOutAlt } from 'react-icons/fa';

const AdminLayout = ({ children }) => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="container-fluid">
      <div className="row">
        
        {/* Sidebar */}
        <nav className="col-md-3 col-lg-2 d-md-block admin-sidebar collapse px-0 position-fixed" id="adminSidebar">
          <div className="d-flex flex-column p-4 h-100">
            <Link className="d-flex align-items-center gap-2 fw-bold text-white fs-4 mb-4 text-decoration-none" to="/">
              <FaCar className="text-primary" />
              <span>Ghar Ki <span className="text-warning">Car</span></span>
            </Link>

            <div className="mb-4 text-muted small border-bottom border-secondary pb-3">
              <span className="d-block text-white fw-bold">{admin?.name || 'Administrator'}</span>
              <span className="d-block text-truncate">{admin?.email || 'admin@gharkicar.com'}</span>
            </div>

            <ul className="nav flex-column gap-2 mb-auto">
              <li className="nav-item">
                <NavLink className="admin-nav-link" to="/admin/dashboard">
                  <FaGauge />
                  Dashboard
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="admin-nav-link" to="/admin/cars">
                  <FaWarehouse />
                  Cars Inventory
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="admin-nav-link" to="/admin/inquiries">
                  <FaEnvelope />
                  Inquiries
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="admin-nav-link" to="/admin/bookings">
                  <FaCalendarCheck />
                  Bookings
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="admin-nav-link" to="/admin/password">
                  <FaLock />
                  Change Password
                </NavLink>
              </li>
            </ul>

            <div className="mt-auto border-top border-secondary pt-3">
              <Link to="/" className="btn btn-outline-light btn-sm w-100 mb-2 d-flex align-items-center justify-content-center gap-2">
                <FaHome />
                Main Website
              </Link>
              <button onClick={handleLogout} className="btn btn-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-2">
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4" style={{ marginLeft: '16.666667%' }}>
          {children}
        </main>

      </div>
    </div>
  );
};

export default AdminLayout;
