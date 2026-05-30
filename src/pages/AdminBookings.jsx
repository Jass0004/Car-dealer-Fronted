import { useState, useEffect } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import { bookingsAPI, carsAPI } from '../services/api';
import { formatDate, formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';
import { FaTrash, FaCheck, FaTimes, FaCalendarCheck, FaUndo, FaEdit } from 'react-icons/fa';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [cars, setCars] = useState([]);
  const [editingVehicleFor, setEditingVehicleFor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchBookings();
  }, [page]);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const { data } = await carsAPI.getAll({ limit: 1000 });
      setCars(data.data.cars);
    } catch (err) {
      console.error('Failed to load cars', err);
    }
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await bookingsAPI.getAll({ page, limit: 10 });
      setBookings(data.data.bookings);
      setTotalPages(data.data.pagination.pages);
    } catch (err) {
      toast.error('Failed to load bookings list');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await bookingsAPI.update(id, { status });
      toast.success(`Booking request marked as: ${status}`);
      fetchBookings();
    } catch (err) {
      toast.error('Failed to update booking request status');
    }
  };

  const handleUpdateNotes = async (id, currentNotes) => {
    const newNotes = window.prompt('Update admin notes (leave blank to clear):', currentNotes || '');
    if (newNotes !== null) {
      try {
        await bookingsAPI.update(id, { adminNotes: newNotes });
        toast.success('Notes updated successfully');
        fetchBookings();
      } catch (err) {
        toast.error('Failed to update notes');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking request permanently?')) {
      try {
        await bookingsAPI.delete(id);
        toast.success('Booking request deleted successfully');
        fetchBookings();
      } catch (err) {
        toast.error('Failed to delete booking request');
      }
    }
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Vehicle Bookings</h2>
          <p className="text-muted mb-0">Confirm booking requests, cancellation processing, and test drives list.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
          <FaCalendarCheck className="text-muted mb-3" size={48} />
          <h4 className="fw-bold">No Booking Requests</h4>
          <p className="text-muted small mb-0">Booking requests created by visitors from vehicle detail view will appear here.</p>
        </div>
      ) : (
        <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
          <div className="w-100 overflow-hidden">
            <table className="table table-hover align-middle mb-0" style={{ tableLayout: 'fixed' }}>
              <thead className="table-dark">
                <tr>
                  <th style={{ width: '17%' }} className="ps-4">Customer Details</th>
                  <th style={{ width: '19%' }}>Vehicle Info</th>
                  <th style={{ width: '14%' }}>Location & Date</th>
                  <th style={{ width: '14%' }}>Message details</th>
                  <th style={{ width: '14%' }}>Admin Notes</th>
                  <th style={{ width: '12%' }}>Status</th>
                  <th style={{ width: '10%', whiteSpace: 'nowrap' }} className="text-end pe-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td className="ps-4">
                      <span className="fw-bold d-block">{booking.customerName}</span>
                      <span className="small text-muted d-block">{booking.email}</span>
                      <span className="small text-muted d-block">{booking.phone}</span>
                    </td>
                    <td>
                      {editingVehicleFor === booking._id ? (
                        <select
                          className="form-select form-select-sm"
                          style={{ maxWidth: '160px' }}
                          defaultValue={booking.carId?._id || ''}
                          onChange={async (e) => {
                            if(e.target.value) {
                              try {
                                await bookingsAPI.update(booking._id, { carId: e.target.value });
                                toast.success('Vehicle updated successfully');
                                fetchBookings();
                              } catch(err) {
                                toast.error('Failed to update vehicle');
                              }
                            }
                            setEditingVehicleFor(null);
                          }}
                          onBlur={() => setEditingVehicleFor(null)}
                          autoFocus
                        >
                          <option value="" disabled>Select vehicle</option>
                          {cars.map(c => (
                            <option key={c._id} value={c._id}>{c.title}</option>
                          ))}
                        </select>
                      ) : (
                        <div className="d-flex align-items-center justify-content-between">
                          <div>
                            {booking.carId ? (
                              <>
                                <span className="fw-bold d-block text-wrap pe-2">
                                  {booking.carId.title}
                                </span>
                                <span className="small text-primary fw-medium">{formatPrice(booking.carId.price)}</span>
                              </>
                            ) : (
                              <span className="text-muted small">Car deleted</span>
                            )}
                          </div>
                          <button
                            onClick={() => setEditingVehicleFor(booking._id)}
                            className="btn btn-sm btn-light border rounded ms-2"
                            style={{ padding: '2px 6px' }}
                            title="Change Vehicle"
                          >
                            <FaEdit size={12} className="text-secondary" />
                          </button>
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="fw-medium text-dark d-block text-wrap pe-2 mb-1">{booking.city}</span>
                      <span className="text-muted d-inline-block px-2 py-1 bg-light rounded small">{formatDate(booking.preferredDate)}</span>
                    </td>
                    <td style={{ maxWidth: '150px' }}>
                      <p className="small text-dark mb-0 text-truncate" title={booking.message || 'No message provided'}>
                        {booking.message || <span className="text-muted fst-italic">No message provided</span>}
                      </p>
                    </td>
                    <td style={{ maxWidth: '150px' }}>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="small text-muted text-truncate pe-2" title={booking.adminNotes || 'No notes'}>
                          {booking.adminNotes || <span className="fst-italic text-black-50">No notes</span>}
                        </div>
                        <button 
                          onClick={() => handleUpdateNotes(booking._id, booking.adminNotes)}
                          className="btn btn-sm btn-light border rounded flex-shrink-0"
                          style={{ padding: '2px 6px' }}
                          title="Edit Notes"
                        >
                          <FaEdit size={12} className="text-secondary" />
                        </button>
                      </div>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm rounded-pill border-0 shadow-sm fw-bold text-center"
                        value={booking.status}
                        onChange={(e) => handleUpdateStatus(booking._id, e.target.value)}
                        style={{
                          backgroundColor: booking.status === 'pending' ? '#fff3cd' : booking.status === 'confirmed' ? '#d1e7dd' : booking.status === 'cancelled' ? '#f8d7da' : '#e2e8f0',
                          color: booking.status === 'pending' ? '#ffc107' : booking.status === 'confirmed' ? '#198754' : booking.status === 'cancelled' ? '#dc3545' : '#475569',
                          fontSize: '0.70rem',
                          cursor: 'pointer',
                          paddingRight: '30px'
                        }}
                      >
                        <option value="pending">PENDING</option>
                        <option value="confirmed">CONFIRMED</option>
                        <option value="completed">COMPLETED</option>
                        <option value="cancelled">CANCELLED</option>
                      </select>
                    </td>
                    <td className="text-end pe-3">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          onClick={() => handleDelete(booking._id)}
                          className="btn btn-sm btn-outline-danger rounded-circle"
                          style={{ width: '36px', height: '36px', padding: 0 }}
                          title="Delete Booking Record"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="card-footer bg-white py-3 border-0">
              <nav className="d-flex justify-content-center">
                <ul className="pagination gap-2 border-0 mb-0">
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button className="page-link rounded-circle" onClick={() => setPage(page - 1)}>&laquo;</button>
                  </li>
                  {[...Array(totalPages)].map((_, i) => (
                    <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                      <button className="page-link rounded-circle" onClick={() => setPage(i + 1)}>{i + 1}</button>
                    </li>
                  ))}
                  <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                    <button className="page-link rounded-circle" onClick={() => setPage(page + 1)}>&raquo;</button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminBookings;
