import { useState, useEffect } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import { carsAPI, inquiriesAPI, bookingsAPI } from '../services/api';
import { formatPrice, formatDate } from '../utils/helpers';
import { FaWarehouse, FaEnvelope, FaCalendarCheck, FaChartBar, FaCarSide, FaCheck, FaTimes, FaInbox } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [carStats, setCarStats] = useState(null);
  const [inquiryStats, setInquiryStats] = useState(null);
  const [bookingStats, setBookingStats] = useState(null);
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      setLoading(true);
      try {
        const [
          carStatsRes,
          inquiryStatsRes,
          bookingStatsRes,
          inquiriesListRes,
          bookingsListRes,
        ] = await Promise.all([
          carsAPI.getStats(),
          inquiriesAPI.getStats(),
          bookingsAPI.getStats(),
          inquiriesAPI.getAll({ limit: 5 }),
          bookingsAPI.getAll({ limit: 5 }),
        ]);

        setCarStats(carStatsRes.data.data);
        setInquiryStats(inquiryStatsRes.data.data);
        setBookingStats(bookingStatsRes.data.data);
        setRecentInquiries(inquiriesListRes.data.data.inquiries);
        setRecentBookings(bookingsListRes.data.data.bookings);
      } catch (err) {
        console.error('Error fetching dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardStats();
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Dashboard</h2>
          <p className="text-muted mb-0">Overview of inventory, inquiries, and customer requests.</p>
        </div>
        <Link to="/admin/cars" className="btn btn-primary rounded-pill px-4">
          Add New Vehicle
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="row g-4 mb-5">
        <div className="col-12 col-sm-6 col-lg-4">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-muted small d-block">Total Inventory</span>
                <span className="fs-3 fw-bold">{carStats?.totalCars || 0} Cars</span>
              </div>
              <div className="p-3 bg-primary-subtle text-primary rounded-3">
                <FaWarehouse size={24} />
              </div>
            </div>
            <div className="mt-3 text-muted small">
              <span className="text-success fw-bold">{carStats?.availableCars || 0}</span> Available |{' '}
              <span className="text-danger fw-bold">{carStats?.soldCars || 0}</span> Sold
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-muted small d-block">Total Inquiries</span>
                <span className="fs-3 fw-bold">{inquiryStats?.total || 0} Leads</span>
              </div>
              <div className="p-3 bg-warning-subtle text-warning rounded-3">
                <FaEnvelope size={24} />
              </div>
            </div>
            <div className="mt-3 text-muted small">
              <span className="text-warning fw-bold">{inquiryStats?.pending || 0}</span> Pending Inquiries
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-muted small d-block">Total Bookings</span>
                <span className="fs-3 fw-bold">{bookingStats?.total || 0} Requests</span>
              </div>
              <div className="p-3 bg-success-subtle text-success rounded-3">
                <FaCalendarCheck size={24} />
              </div>
            </div>
            <div className="mt-3 text-muted small">
              <span className="text-success fw-bold">{bookingStats?.pending || 0}</span> Awaiting Action
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Recent Inquiries */}
        <div className="col-lg-6">
          <div className="card shadow-sm border-0 rounded-4 p-4 bg-white h-100">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="fw-bold mb-0">Recent Customer Inquiries</h5>
              <Link to="/admin/inquiries" className="small text-decoration-none">
                View All
              </Link>
            </div>

            {recentInquiries.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <FaInbox className="mb-2" size={30} />
                <p className="small mb-0">No recent inquiries received.</p>
              </div>
            ) : (
              <div className="list-group list-group-flush">
                {recentInquiries.map((inquiry) => (
                  <div key={inquiry._id} className="list-group-item py-3 px-0 border-0 border-bottom">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h6 className="fw-bold text-dark mb-1">{inquiry.customerName}</h6>
                        <p className="text-muted small mb-1">{inquiry.carId?.title || 'General'}</p>
                        <p className="small text-muted mb-0">"{inquiry.message}"</p>
                      </div>
                      <div className="text-end">
                        <span className={`badge mb-2 rounded-pill px-3 py-1 bg-opacity-10 text-${inquiry.status === 'pending' ? 'warning' : inquiry.status === 'reviewed' ? 'info' : 'success'}`} style={{ backgroundColor: inquiry.status === 'pending' ? '#fff3cd' : inquiry.status === 'reviewed' ? '#cff4fc' : '#d1e7dd' }}>
                          {inquiry.status}
                        </span>
                        <span className="d-block text-muted small">{formatDate(inquiry.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="col-lg-6">
          <div className="card shadow-sm border-0 rounded-4 p-4 bg-white h-100">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="fw-bold mb-0">Recent Booking Requests</h5>
              <Link to="/admin/bookings" className="small text-decoration-none">
                View All
              </Link>
            </div>

            {recentBookings.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <FaInbox className="mb-2" size={30} />
                <p className="small mb-0">No booking requests made yet.</p>
              </div>
            ) : (
              <div className="list-group list-group-flush">
                {recentBookings.map((booking) => (
                  <div key={booking._id} className="list-group-item py-3 px-0 border-0 border-bottom">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h6 className="fw-bold text-dark mb-1">{booking.customerName}</h6>
                        <p className="text-muted small mb-1">{booking.carId?.title}</p>
                        <p className="small text-muted mb-0">City: {booking.city} | Preferred Date: {formatDate(booking.preferredDate)}</p>
                      </div>
                      <div className="text-end">
                        <span className="badge rounded-pill px-3 py-1 bg-opacity-10 mb-2" style={{ backgroundColor: booking.status === 'pending' ? '#fff3cd' : booking.status === 'confirmed' ? '#d1e7dd' : '#f8d7da', color: booking.status === 'pending' ? '#ffc107' : booking.status === 'confirmed' ? '#198754' : '#dc3545' }}>
                          {booking.status}
                        </span>
                        <span className="d-block text-muted small">{formatDate(booking.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
