import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../layouts/Layout';
import CarCard from '../components/CarCard';
import { carsAPI, inquiriesAPI, bookingsAPI } from '../services/api';
import { formatPrice, fuelTypeColor, getCarImage } from '../utils/helpers';
import { toast } from 'react-toastify';
import {
  FaGasPump,
  FaCogs,
  FaCalendarAlt,
  FaPalette,
  FaCarSide,
  FaTachometerAlt,
  FaUsers,
  FaWrench,
  FaCheckCircle,
  FaTimesCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaUser,
  FaBuilding,
  FaFileContract,
} from 'react-icons/fa';

const CarDetail = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [relatedCars, setRelatedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  
  // Inquiry Form State
  const [inquiryForm, setInquiryForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    message: 'Hello, I am interested in this car. Please contact me with more information.',
  });
  const [submittingInquiry, setSubmittingInquiry] = useState(false);

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    city: '',
    preferredDate: '',
    message: '',
  });
  const [submittingBooking, setSubmittingBooking] = useState(false);

  useEffect(() => {
    const fetchCarDetails = async () => {
      setLoading(true);
      try {
        const [carRes, relatedRes] = await Promise.all([
          carsAPI.getById(id),
          carsAPI.getRelated(id),
        ]);
        setCar(carRes.data.data);
        setRelatedCars(relatedRes.data.data);
        setActiveImage(getCarImage(carRes.data.data.images));
      } catch (err) {
        console.error('Error loading car details:', err);
        toast.error('Failed to load car details');
      } finally {
        setLoading(false);
      }
    };
    fetchCarDetails();
  }, [id]);

  const handleInquiryChange = (e) => {
    setInquiryForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBookingChange = (e) => {
    setBookingForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setSubmittingInquiry(true);
    try {
      await inquiriesAPI.create({
        carId: id,
        ...inquiryForm,
      });
      toast.success('Inquiry submitted successfully! Our admin will contact you.');
      setInquiryForm({
        customerName: '',
        email: '',
        phone: '',
        message: 'Hello, I am interested in this car. Please contact me with more information.',
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit inquiry');
    } finally {
      setSubmittingInquiry(false);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setSubmittingBooking(true);
    try {
      await bookingsAPI.create({
        carId: id,
        ...bookingForm,
      });
      toast.success('Booking request registered! Admin will contact you shortly.');
      setBookingForm({
        customerName: '',
        email: '',
        phone: '',
        city: '',
        preferredDate: '',
        message: '',
      });
      // Close booking modal
      const modalElement = document.getElementById('bookingModal');
      const modal = window.bootstrap?.Modal.getInstance(modalElement);
      modal?.hide();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to request booking');
    } finally {
      setSubmittingBooking(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Layout>
    );
  }

  if (!car) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <h3>Car listing not found</h3>
          <Link to="/cars" className="btn btn-primary mt-3">Back to listings</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-5">
        
        {/* Navigation Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/cars">Cars</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{car.title}</li>
          </ol>
        </nav>

        {/* Title Details Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-start mb-4 gap-3">
          <div>
            <span
              className="badge text-white mb-2"
              style={{ backgroundColor: fuelTypeColor(car.fuelType) }}
            >
              {car.fuelType}
            </span>
            <h1 className="fw-bold text-dark">{car.title}</h1>
            <p className="text-muted d-flex align-items-center gap-2">
              <span>{car.brand}</span> • <span>{car.model}</span> • <span>{car.year}</span>
            </p>
          </div>
          <div className="text-lg-end">
            <span className="text-muted small d-block">Selling Price</span>
            <span className="text-primary fw-extrabold fs-2">{formatPrice(car.price)}</span>
            <div className="mt-1">
              {car.availability ? (
                <span className="badge bg-success-subtle text-success border border-success px-3 py-2 rounded-pill">
                  <FaCheckCircle className="me-1" /> AVAILABLE FOR SALE
                </span>
              ) : (
                <span className="badge bg-danger-subtle text-danger border border-danger px-3 py-2 rounded-pill">
                  <FaTimesCircle className="me-1" /> SOLD OUT
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="row g-4">
          
          {/* Gallery & Specifications */}
          <div className="col-lg-8">
            {/* Gallery */}
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 p-3 bg-white">
              <div className="aspect-ratio-16x9 rounded-3 overflow-hidden mb-3">
                <img
                  src={activeImage}
                  alt={car.title}
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
              </div>

              {car.images && car.images.length > 1 && (
                <div className="d-flex gap-2 overflow-auto py-1">
                  {car.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(img)}
                      className={`btn p-0 border rounded-3 overflow-hidden flex-shrink-0 ${
                        activeImage === img ? 'border-primary border-2 shadow' : ''
                      }`}
                      style={{ width: '80px', height: '60px' }}
                    >
                      <img src={img} alt="" className="w-100 h-100" style={{ objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specifications Cards Grid */}
            <div className="card shadow-sm border-0 rounded-4 p-4 bg-white mb-4">
              <h4 className="fw-bold mb-4 border-bottom pb-2">Vehicle Specifications</h4>
              <div className="row g-3">
                <div className="col-6 col-md-3">
                  <div className="bg-light p-3 rounded-3 text-center h-100">
                    <FaCalendarAlt className="text-primary mb-2" size={24} />
                    <span className="d-block text-muted small">Year</span>
                    <span className="fw-bold">{car.year}</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="bg-light p-3 rounded-3 text-center h-100">
                    <FaGasPump className="text-primary mb-2" size={24} />
                    <span className="d-block text-muted small">Fuel Type</span>
                    <span className="fw-bold">{car.fuelType}</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="bg-light p-3 rounded-3 text-center h-100">
                    <FaCogs className="text-primary mb-2" size={24} />
                    <span className="d-block text-muted small">Transmission</span>
                    <span className="fw-bold">{car.transmission}</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="bg-light p-3 rounded-3 text-center h-100">
                    <FaTachometerAlt className="text-primary mb-2" size={24} />
                    <span className="d-block text-muted small">Mileage</span>
                    <span className="fw-bold">{car.mileage.toLocaleString('en-IN')} km</span>
                  </div>
                </div>
                
                <div className="col-6 col-md-3">
                  <div className="bg-light p-3 rounded-3 text-center h-100">
                    <FaPalette className="text-primary mb-2" size={24} />
                    <span className="d-block text-muted small">Color</span>
                    <span className="fw-bold">{car.color}</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="bg-light p-3 rounded-3 text-center h-100">
                    <FaCarSide className="text-primary mb-2" size={24} />
                    <span className="d-block text-muted small">Body Type</span>
                    <span className="fw-bold">{car.bodyType || 'Sedan'}</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="bg-light p-3 rounded-3 text-center h-100">
                    <FaUsers className="text-primary mb-2" size={24} />
                    <span className="d-block text-muted small">Capacity</span>
                    <span className="fw-bold">{car.seatingCapacity || 5} Seats</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="bg-light p-3 rounded-3 text-center h-100">
                    <FaWrench className="text-primary mb-2" size={24} />
                    <span className="d-block text-muted small">Engine</span>
                    <span className="fw-bold">{car.engineCC > 0 ? `${car.engineCC} CC` : 'Electric'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Seller Description */}
            <div className="card shadow-sm border-0 rounded-4 p-4 bg-white">
              <h4 className="fw-bold mb-3 border-bottom pb-2">Description</h4>
              <p className="text-muted" style={{ lineHeight: '1.7', whiteSpace: 'pre-line' }}>
                {car.description}
              </p>
            </div>
          </div>

          {/* Booking & Inquiry Forms Column */}
          <div className="col-lg-4">
            
            {/* Booking request CTA */}
            {car.availability && (
              <div className="card shadow-sm border-0 rounded-4 bg-primary text-white p-4 mb-4">
                <h4 className="fw-bold text-white mb-2">Book This Car</h4>
                <p className="small text-white-50">Reserve this car and schedule a home test drive in your city immediately.</p>
                <button
                  className="btn btn-warning text-dark w-100 py-3 fw-bold rounded-3 d-flex align-items-center justify-content-center gap-2 mt-2 shadow-sm"
                  data-bs-toggle="modal"
                  data-bs-target="#bookingModal"
                >
                  <FaFileContract /> BOOK NOW
                </button>
              </div>
            )}

            {/* Quick Inquiry Form */}
            <div className="card shadow-sm border-0 rounded-4 p-4 bg-white">
              <h4 className="fw-bold text-dark mb-3 border-bottom pb-2">Inquire About Car</h4>
              <form onSubmit={handleInquirySubmit}>
                <div className="mb-3">
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0">
                      <FaUser className="text-muted" />
                    </span>
                    <input
                      type="text"
                      className="form-control bg-light border-0"
                      name="customerName"
                      placeholder="Your Full Name"
                      required
                      value={inquiryForm.customerName}
                      onChange={handleInquiryChange}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0">
                      <FaEnvelope className="text-muted" />
                    </span>
                    <input
                      type="email"
                      className="form-control bg-light border-0"
                      name="email"
                      placeholder="Your Email Address"
                      required
                      value={inquiryForm.email}
                      onChange={handleInquiryChange}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0">
                      <FaPhoneAlt className="text-muted" />
                    </span>
                    <input
                      type="tel"
                      className="form-control bg-light border-0"
                      name="phone"
                      placeholder="Your Mobile Number"
                      required
                      value={inquiryForm.phone}
                      onChange={handleInquiryChange}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <textarea
                    className="form-control bg-light border-0"
                    rows="4"
                    name="message"
                    placeholder="Enter message details..."
                    required
                    value={inquiryForm.message}
                    onChange={handleInquiryChange}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={submittingInquiry}
                  className="btn btn-premium btn-premium-primary w-100 py-3"
                >
                  {submittingInquiry ? 'Sending Inquiry...' : 'Submit Inquiry'}
                </button>
              </form>
            </div>

          </div>

        </div>

        {/* Related Vehicles Section */}
        {relatedCars.length > 0 && (
          <div className="mt-5 pt-4">
            <h3 className="fw-bold mb-4 text-dark">Related Listings</h3>
            <div className="row g-4">
              {relatedCars.map((relatedCar) => (
                <div key={relatedCar._id} className="col-md-6 col-lg-3">
                  <CarCard car={relatedCar} />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Booking Form Modal Component */}
      <div className="modal fade" id="bookingModal" tabIndex="-1" aria-labelledby="bookingModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-4 border-0 shadow">
            <div className="modal-header border-0 pb-0">
              <h5 className="modal-title fw-bold text-dark" id="bookingModalLabel">Car Booking Request</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form onSubmit={handleBookingSubmit}>
              <div className="modal-body p-4">
                <p className="text-muted small mb-4">Please submit your details. Our admin team will verify vehicle availability and confirm your schedule.</p>
                
                <div className="mb-3">
                  <label className="form-label small fw-semibold text-muted">Full Name</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaUser className="text-muted" /></span>
                    <input
                      type="text"
                      className="form-control bg-light border-0"
                      name="customerName"
                      required
                      value={bookingForm.customerName}
                      onChange={handleBookingChange}
                    />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col">
                    <label className="form-label small fw-semibold text-muted">Email</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaEnvelope className="text-muted" /></span>
                      <input
                        type="email"
                        className="form-control bg-light border-0"
                        name="email"
                        required
                        value={bookingForm.email}
                        onChange={handleBookingChange}
                      />
                    </div>
                  </div>
                  <div className="col">
                    <label className="form-label small fw-semibold text-muted">Mobile</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaPhoneAlt className="text-muted" /></span>
                      <input
                        type="tel"
                        className="form-control bg-light border-0"
                        name="phone"
                        required
                        value={bookingForm.phone}
                        onChange={handleBookingChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col">
                    <label className="form-label small fw-semibold text-muted">City</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaBuilding className="text-muted" /></span>
                      <input
                        type="text"
                        className="form-control bg-light border-0"
                        name="city"
                        required
                        value={bookingForm.city}
                        onChange={handleBookingChange}
                      />
                    </div>
                  </div>
                  <div className="col">
                    <label className="form-label small fw-semibold text-muted">Preferred Date</label>
                    <input
                      type="date"
                      className="form-control bg-light border-0"
                      name="preferredDate"
                      required
                      value={bookingForm.preferredDate}
                      onChange={handleBookingChange}
                    />
                  </div>
                </div>

                <div className="mb-2">
                  <label className="form-label small fw-semibold text-muted">Special Request (Optional)</label>
                  <textarea
                    className="form-control bg-light border-0"
                    rows="3"
                    name="message"
                    placeholder="Provide special delivery requirements or queries..."
                    value={bookingForm.message}
                    onChange={handleBookingChange}
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer border-0 pt-0 pb-4 justify-content-between px-4">
                <button type="button" className="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                <button
                  type="submit"
                  disabled={submittingBooking}
                  className="btn btn-premium btn-premium-primary px-4"
                >
                  {submittingBooking ? 'Submitting...' : 'Confirm Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CarDetail;
