import { useState, useEffect } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import { carsAPI } from '../services/api';
import { formatPrice, getCarImage } from '../utils/helpers';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaPlus, FaCheckCircle, FaTimesCircle, FaImage, FaWarehouse } from 'react-icons/fa';
import { Modal } from 'bootstrap';

const AdminCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Form modal modes
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedCarId, setSelectedCarId] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    fuelType: 'Petrol',
    transmission: 'Manual',
    mileage: '',
    color: '',
    price: '',
    description: '',
    seatingCapacity: 5,
    engineCC: '',
    bodyType: 'Sedan',
    featured: false,
    availability: true,
  });
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCars();
  }, [page]);

  const fetchCars = async () => {
    setLoading(true);
    try {
      const { data } = await carsAPI.getAll({ page, limit: 10 });
      setCars(data.data.cars);
      setTotalPages(data.data.pagination.pages);
    } catch (err) {
      toast.error('Failed to load cars list');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  const openAddModal = () => {
    setEditMode(false);
    setFormData({
      title: '',
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      fuelType: 'Petrol',
      transmission: 'Manual',
      mileage: '',
      color: '',
      price: '',
      description: '',
      seatingCapacity: 5,
      engineCC: '',
      bodyType: 'Sedan',
      featured: false,
      availability: true,
    });
    setSelectedFiles([]);
    setSelectedCarId(null);
    setModalOpen(true);
    // Trigger bootstrap modal
    const modalElement = new Modal(document.getElementById('carFormModal'));
    modalElement.show();
  };

  const openEditModal = (car) => {
    setEditMode(true);
    setSelectedCarId(car._id);
    setFormData({
      title: car.title || '',
      brand: car.brand || '',
      model: car.model || '',
      year: car.year || new Date().getFullYear(),
      fuelType: car.fuelType || 'Petrol',
      transmission: car.transmission || 'Manual',
      mileage: car.mileage || '',
      color: car.color || '',
      price: car.price || '',
      description: car.description || '',
      seatingCapacity: car.seatingCapacity || 5,
      engineCC: car.engineCC || '',
      bodyType: car.bodyType || 'Sedan',
      featured: car.featured || false,
      availability: car.availability !== undefined ? car.availability : true,
    });
    setSelectedFiles([]);
    setModalOpen(true);
    const modalElement = new Modal(document.getElementById('carFormModal'));
    modalElement.show();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    const submitData = { ...formData, images: selectedFiles };

    try {
      if (editMode) {
        await carsAPI.update(selectedCarId, submitData);
        toast.success('Car updated successfully');
      } else {
        await carsAPI.create(submitData);
        toast.success('Car added successfully to inventory');
      }
      
      // Close modal
      const modalElement = document.getElementById('carFormModal');
      const modalInstance = Modal.getInstance(modalElement);
      modalInstance?.hide();
      
      fetchCars();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error occurred while saving car');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this car listing permanently?')) {
      try {
        await carsAPI.delete(id);
        toast.success('Car deleted successfully');
        fetchCars();
      } catch (err) {
        toast.error('Failed to delete car listing');
      }
    }
  };

  const handleToggleAvailability = async (car) => {
    try {
      await carsAPI.update(car._id, { availability: !car.availability });
      toast.success(`Car availability updated successfully`);
      fetchCars();
    } catch (err) {
      toast.error('Failed to update availability status');
    }
  };

  const fuelTypesList = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'];
  const transmissionsList = ['Manual', 'Automatic'];
  const bodyTypesList = ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Convertible', 'Wagon', 'Van', 'Truck', 'Other'];

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Cars Inventory</h2>
          <p className="text-muted mb-0">Add, edit, view, delete listings, and upload high resolution photos.</p>
        </div>
        <button onClick={openAddModal} className="btn btn-primary rounded-pill px-4 py-2 d-flex align-items-center gap-2">
          <FaPlus /> Add Car Listing
        </button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : cars.length === 0 ? (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
          <FaWarehouse className="text-muted mb-3" size={48} />
          <h4 className="fw-bold">No Cars listed yet</h4>
          <p className="text-muted small">Get started by uploading your first listing card details.</p>
          <button onClick={openAddModal} className="btn btn-premium btn-premium-primary mt-2">
            Create First Listing
          </button>
        </div>
      ) : (
        <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th className="ps-4">Image</th>
                  <th>Title</th>
                  <th>Brand</th>
                  <th>Year</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Featured</th>
                  <th className="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car) => (
                  <tr key={car._id}>
                    <td className="ps-4">
                      <img
                        src={getCarImage(car.images)}
                        alt=""
                        className="rounded-3"
                        style={{ width: '60px', height: '45px', objectFit: 'cover' }}
                      />
                    </td>
                    <td className="fw-bold text-truncate" style={{ maxWidth: '200px' }}>
                      {car.title}
                    </td>
                    <td>{car.brand}</td>
                    <td>{car.year}</td>
                    <td className="fw-bold text-primary">{formatPrice(car.price)}</td>
                    <td>
                      <button
                        onClick={() => handleToggleAvailability(car)}
                        className={`btn btn-sm rounded-pill px-3 ${
                          car.availability ? 'btn-success-subtle text-success' : 'btn-danger-subtle text-danger'
                        }`}
                        style={{ backgroundColor: car.availability ? '#d1e7dd' : '#f8d7da', border: 'none' }}
                      >
                        {car.availability ? 'Available' : 'Sold'}
                      </button>
                    </td>
                    <td>
                      {car.featured ? (
                        <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">Yes</span>
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                    <td className="text-end pe-4">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          onClick={() => openEditModal(car)}
                          className="btn btn-sm btn-outline-primary rounded-circle"
                          style={{ width: '36px', height: '36px', padding: 0 }}
                          title="Edit car details"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(car._id)}
                          className="btn btn-sm btn-outline-danger rounded-circle"
                          style={{ width: '36px', height: '36px', padding: 0 }}
                          title="Delete car listing"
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

          {/* Pagination */}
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

      {/* Form Modal for Add/Edit car listings */}
      <div className="modal fade" id="carFormModal" tabIndex="-1" aria-labelledby="carFormModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <form onSubmit={handleSubmit} className="modal-content rounded-4 border-0 shadow">
            <div className="modal-header bg-dark text-white rounded-top-4 py-3">
              <h5 className="modal-title fw-bold" id="carFormModalLabel">
                {editMode ? 'Modify Vehicle Details' : 'Publish New Car Listing'}
              </h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
              <div className="modal-body p-4">
                
                {/* Basic Details */}
                <h6 className="fw-bold text-primary mb-3 border-bottom pb-2">1. Basic Specifications</h6>
                <div className="mb-3">
                  <label className="form-label small fw-semibold text-muted">Car Display Title</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    name="title"
                    required
                    placeholder="e.g. Maruti Suzuki Swift VXI 2022"
                    value={formData.title}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Brand Manufacturer</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      name="brand"
                      required
                      placeholder="e.g. Hyundai"
                      value={formData.brand}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Model Name</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      name="model"
                      required
                      placeholder="e.g. Creta"
                      value={formData.model}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Model Year</label>
                    <input
                      type="number"
                      className="form-control rounded-3"
                      name="year"
                      required
                      value={formData.year}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Price (₹ INR)</label>
                    <input
                      type="number"
                      className="form-control rounded-3"
                      name="price"
                      required
                      placeholder="e.g. 650000"
                      value={formData.price}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Mileage (km)</label>
                    <input
                      type="number"
                      className="form-control rounded-3"
                      name="mileage"
                      required
                      placeholder="e.g. 15000"
                      value={formData.mileage}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Color</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      name="color"
                      required
                      placeholder="e.g. Metallic Red"
                      value={formData.color}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Technical details */}
                <h6 className="fw-bold text-primary mb-3 border-bottom pb-2 mt-4">2. Technical Specifications</h6>
                <div className="row g-3 mb-3">
                  <div className="col-md-3">
                    <label className="form-label small fw-semibold text-muted">Fuel Type</label>
                    <select
                      className="form-select rounded-3"
                      name="fuelType"
                      value={formData.fuelType}
                      onChange={handleInputChange}
                    >
                      {fuelTypesList.map((f) => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label className="form-label small fw-semibold text-muted">Transmission</label>
                    <select
                      className="form-select rounded-3"
                      name="transmission"
                      value={formData.transmission}
                      onChange={handleInputChange}
                    >
                      {transmissionsList.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label className="form-label small fw-semibold text-muted">Body Type</label>
                    <select
                      className="form-select rounded-3"
                      name="bodyType"
                      value={formData.bodyType}
                      onChange={handleInputChange}
                    >
                      {bodyTypesList.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label className="form-label small fw-semibold text-muted">Engine Displacement (CC)</label>
                    <input
                      type="number"
                      className="form-control rounded-3"
                      name="engineCC"
                      placeholder="e.g. 1197"
                      value={formData.engineCC}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Additional Settings */}
                <div className="row g-3 mb-3 align-items-center">
                  <div className="col-md-4">
                    <div className="form-check form-switch p-3 bg-light rounded-3">
                      <input
                        className="form-check-input ms-0 me-2"
                        type="checkbox"
                        id="featuredSwitch"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label fw-semibold text-muted" htmlFor="featuredSwitch">Featured Listing</label>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-check form-switch p-3 bg-light rounded-3">
                      <input
                        className="form-check-input ms-0 me-2"
                        type="checkbox"
                        id="availabilitySwitch"
                        name="availability"
                        checked={formData.availability}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label fw-semibold text-muted" htmlFor="availabilitySwitch">Mark Available</label>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="form-label small fw-semibold text-muted">Seller Description Details</label>
                  <textarea
                    className="form-control rounded-3"
                    name="description"
                    rows="4"
                    required
                    placeholder="Provide description regarding vehicle status, service history, mechanical updates..."
                    value={formData.description}
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                {/* Image Upload */}
                <h6 className="fw-bold text-primary mb-3 border-bottom pb-2">3. Media Galleries</h6>
                <div className="mb-2">
                  <label className="form-label small fw-semibold text-muted d-flex align-items-center gap-2">
                    <FaImage /> Select Multiple Photos (Up to 10)
                  </label>
                  <input
                    type="file"
                    className="form-control rounded-3"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  <div className="form-text small">
                    {editMode ? 'Uploading new images will append them to the existing list.' : 'Select high-quality images from computer.'}
                  </div>
                </div>

              </div>
              
              <div className="modal-footer bg-light rounded-bottom-4 border-0 py-3">
                <button type="button" className="btn btn-secondary rounded-pill px-4" data-bs-dismiss="modal">Close</button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-premium btn-premium-primary px-4"
                >
                  {saving ? 'Processing upload...' : editMode ? 'Update Details' : 'Publish Listing'}
                </button>
              </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminCars;
