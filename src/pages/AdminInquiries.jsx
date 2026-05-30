import { useState, useEffect } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import { inquiriesAPI, carsAPI } from '../services/api';
import { formatDate, formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';
import { FaTrash, FaCheck, FaFolderOpen, FaInbox, FaUndo, FaEdit } from 'react-icons/fa';

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [cars, setCars] = useState([]);
  const [editingVehicleFor, setEditingVehicleFor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchInquiries();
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

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const { data } = await inquiriesAPI.getAll({ page, limit: 10 });
      setInquiries(data.data.inquiries);
      setTotalPages(data.data.pagination.pages);
    } catch (err) {
      toast.error('Failed to load customer inquiries list');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await inquiriesAPI.update(id, { status });
      toast.success(`Inquiry updated status to: ${status}`);
      fetchInquiries();
    } catch (err) {
      toast.error('Failed to update inquiry status');
    }
  };

  const handleUpdateNotes = async (id, currentNotes) => {
    const newNotes = window.prompt('Update admin notes (leave blank to clear):', currentNotes || '');
    if (newNotes !== null) {
      try {
        await inquiriesAPI.update(id, { adminNotes: newNotes });
        toast.success('Notes updated successfully');
        fetchInquiries();
      } catch (err) {
        toast.error('Failed to update notes');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this inquiry permanently?')) {
      try {
        await inquiriesAPI.delete(id);
        toast.success('Inquiry deleted successfully');
        fetchInquiries();
      } catch (err) {
        toast.error('Failed to delete inquiry');
      }
    }
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Customer Inquiries</h2>
          <p className="text-muted mb-0">Manage customer messages, mark resolved, and keep track of leads.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : inquiries.length === 0 ? (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
          <FaInbox className="text-muted mb-3" size={48} />
          <h4 className="fw-bold">No Inquiries Found</h4>
          <p className="text-muted small mb-0">Customer requests submitted via car detail detail page forms will populate here.</p>
        </div>
      ) : (
        <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
          <div className="w-100 overflow-hidden">
            <table className="table table-hover align-middle mb-0" style={{ tableLayout: 'fixed' }}>
              <thead className="table-dark">
                <tr>
                  <th style={{ width: '18%' }} className="ps-4">Customer Details</th>
                  <th style={{ width: '19%' }}>Vehicle Requested</th>
                  <th style={{ width: '15%' }}>Message details</th>
                  <th style={{ width: '15%' }}>Admin Notes</th>
                  <th style={{ width: '10%' }}>Date</th>
                  <th style={{ width: '13%' }}>Status</th>
                  <th style={{ width: '10%', whiteSpace: 'nowrap' }} className="text-end pe-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => (
                  <tr key={inquiry._id}>
                    <td className="ps-4">
                      <span className="fw-bold d-block">{inquiry.customerName}</span>
                      <span className="small text-muted d-block">{inquiry.email}</span>
                      <span className="small text-muted d-block">{inquiry.phone}</span>
                    </td>
                    <td>
                      {editingVehicleFor === inquiry._id ? (
                        <select
                          className="form-select form-select-sm"
                          style={{ maxWidth: '160px' }}
                          defaultValue={inquiry.carId?._id || ''}
                          onChange={async (e) => {
                            if(e.target.value) {
                              try {
                                await inquiriesAPI.update(inquiry._id, { carId: e.target.value });
                                toast.success('Vehicle updated successfully');
                                fetchInquiries();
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
                            {inquiry.carId ? (
                              <>
                                <span className="fw-bold d-block text-wrap pe-2">
                                  {inquiry.carId.title}
                                </span>
                                <span className="small text-primary fw-medium">{formatPrice(inquiry.carId.price)}</span>
                              </>
                            ) : (
                              <span className="text-muted small">Car listing deleted</span>
                            )}
                          </div>
                          <button
                            onClick={() => setEditingVehicleFor(inquiry._id)}
                            className="btn btn-sm btn-light border rounded ms-2"
                            style={{ padding: '2px 6px' }}
                            title="Change Vehicle"
                          >
                            <FaEdit size={12} className="text-secondary" />
                          </button>
                        </div>
                      )}
                    </td>
                    <td style={{ maxWidth: '150px' }}>
                      <p className="small text-dark mb-0 text-truncate" title={inquiry.message}>
                        {inquiry.message}
                      </p>
                    </td>
                    <td style={{ maxWidth: '150px' }}>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="small text-muted text-truncate pe-2" title={inquiry.adminNotes || 'No notes'}>
                          {inquiry.adminNotes || <span className="fst-italic text-black-50">No notes</span>}
                        </div>
                        <button 
                          onClick={() => handleUpdateNotes(inquiry._id, inquiry.adminNotes)}
                          className="btn btn-sm btn-light border rounded flex-shrink-0"
                          style={{ padding: '2px 6px' }}
                          title="Edit Notes"
                        >
                          <FaEdit size={12} className="text-secondary" />
                        </button>
                      </div>
                    </td>
                    <td className="small text-muted">{formatDate(inquiry.createdAt)}</td>
                    <td>
                      <select
                        className="form-select form-select-sm rounded-pill border-0 shadow-sm fw-bold text-center"
                        value={inquiry.status}
                        onChange={(e) => handleUpdateStatus(inquiry._id, e.target.value)}
                        style={{
                          backgroundColor: inquiry.status === 'pending' ? '#fff3cd' : inquiry.status === 'reviewed' ? '#cff4fc' : '#d1e7dd',
                          color: inquiry.status === 'pending' ? '#ffc107' : inquiry.status === 'reviewed' ? '#17a2b8' : '#198754',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          paddingRight: '30px'
                        }}
                      >
                        <option value="pending">PENDING</option>
                        <option value="reviewed">REVIEWED</option>
                        <option value="resolved">RESOLVED</option>
                      </select>
                    </td>
                    <td className="text-end pe-3">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          onClick={() => handleDelete(inquiry._id)}
                          className="btn btn-sm btn-outline-danger rounded-circle"
                          style={{ width: '36px', height: '36px', padding: 0 }}
                          title="Delete Request"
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

export default AdminInquiries;
