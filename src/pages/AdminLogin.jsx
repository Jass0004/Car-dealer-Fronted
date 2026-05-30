import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FaCar, FaLock, FaEnvelope } from 'react-icons/fa';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Admin login successful! Welcome back.');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100 position-relative hero-gradient overflow-auto"
    >
      <div className="hero-shape-1"></div>
      
      <div className="premium-card overflow-hidden shadow-lg border-0" style={{ maxWidth: '900px', width: '95%', zIndex: 1, marginTop: '10vh', marginBottom: '10vh' }}>
        <div className="row g-0">
          
          {/* Left Side: Branding & Back Button (Applies only on large screens, stacks on mobile) */}
          <div className="col-12 col-lg-5 text-white p-4 p-lg-5 d-flex flex-column justify-content-between position-relative" style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)' }}>
            <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'radial-gradient(circle at top left, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 60%)', zIndex: 0 }}></div>
            
            <div className="position-relative" style={{ zIndex: 1 }}>
              <div className="d-inline-flex p-3 bg-white text-primary rounded-circle mb-4 shadow">
                <FaCar size={32} />
              </div>
              <h2 className="fw-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>Ghar Ki Car</h2>
              <p className="opacity-75 mb-0 fs-5">Administration Dashboard Portal</p>
            </div>

            <div className="position-relative mt-5 mt-lg-0" style={{ zIndex: 1 }}>
              <a href="/" className="text-white text-decoration-none small transition-all hover-zoom d-inline-block opacity-75">
                &larr; Return to Main Website
              </a>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="col-12 col-lg-7 p-4 p-sm-5 bg-white">
            
            <div className="mb-5 text-center text-lg-start">
              <h3 className="fw-bold text-dark mb-1">Sign In</h3>
              <span className="text-muted small">Enter your credentials to access the dashboard.</span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label small fw-bold text-muted mb-2 letter-spacing-1">EMAIL ADDRESS</label>
                <div className="input-group input-group-lg shadow-sm rounded-pill overflow-hidden border bg-light">
                  <span className="input-group-text bg-transparent border-0 ps-4"><FaEnvelope className="text-muted" /></span>
                  <input
                    type="email"
                    className="form-control border-0 bg-transparent py-3 fs-6"
                    placeholder="admin@gharkicar.com"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ boxShadow: 'none' }}
                  />
                </div>
              </div>

              <div className="mb-4 pb-2">
                <label className="form-label small fw-bold text-muted mb-2 letter-spacing-1">SECRET PASSWORD</label>
                <div className="input-group input-group-lg shadow-sm rounded-pill overflow-hidden border bg-light">
                  <span className="input-group-text bg-transparent border-0 ps-4"><FaLock className="text-muted" /></span>
                  <input
                    type="password"
                    className="form-control border-0 bg-transparent py-3 fs-6"
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ boxShadow: 'none' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-premium btn-premium-primary w-100 py-3 fs-6 mt-2 shadow"
              >
                {loading ? (
                  <span><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Authenticating...</span>
                ) : 'Secure Authorization Login'}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
