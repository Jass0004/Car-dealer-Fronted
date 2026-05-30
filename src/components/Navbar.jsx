import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCompare } from '../context/CompareContext';
import { FaCar, FaExchangeAlt, FaUserShield, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { compareList } = useCompare();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm py-3">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold text-white fs-3" to="/">
          <FaCar className="text-primary" />
          <span>Ghar Ki <span className="text-warning">Car</span></span>
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-1 gap-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/cars">
                Browse Cars
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/compare">
                Compare {compareList.length > 0 && <span className="badge bg-warning text-dark rounded-pill ms-1">{compareList.length}</span>}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/contact">
                Contact Us
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            {compareList.length > 0 && (
              <Link to="/compare" className="btn btn-outline-warning d-none d-lg-flex align-items-center gap-2 btn-sm rounded-pill px-3">
                <FaExchangeAlt />
                Compare ({compareList.length})
              </Link>
            )}
            
            {isAuthenticated ? (
              <div className="d-flex gap-2">
                <Link to="/admin/dashboard" className="btn btn-primary btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-2">
                  <FaUserShield />
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn btn-outline-danger btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-2">
                  <FaSignOutAlt />
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/admin/login" className="btn btn-outline-light btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-2">
                <FaUserShield />
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
