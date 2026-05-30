import { useState } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import { authAPI } from '../services/api';
import { toast } from 'react-toastify';
import { FaLock, FaKey } from 'react-icons/fa';

const AdminPassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return toast.error('New passwords do not match');
    }
    setLoading(true);
    try {
      await authAPI.updatePassword({ currentPassword, newPassword });
      toast.success('Password updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Change Admin Password</h2>
        <p className="text-muted mb-0">Securely update your authorization credentials here.</p>
      </div>

      <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5 bg-white" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label small fw-semibold text-muted">Current Admin Password</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0"><FaLock className="text-muted" /></span>
              <input
                type="password"
                className="form-control bg-light border-0 py-3"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
          </div>

          <hr className="my-4 text-secondary" />

          <div className="mb-4">
            <label className="form-label small fw-semibold text-muted">New Secret Password</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0"><FaKey className="text-muted" /></span>
              <input
                type="password"
                className="form-control bg-light border-0 py-3"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label small fw-semibold text-muted">Confirm New Password</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0"><FaKey className="text-muted" /></span>
              <input
                type="password"
                className="form-control bg-light border-0 py-3"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-premium btn-premium-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2"
          >
            {loading ? 'Saving Changes...' : 'Update Authorization Credentials'}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminPassword;
