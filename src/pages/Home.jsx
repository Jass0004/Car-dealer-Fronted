import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../layouts/Layout';
import CarCard from '../components/CarCard';
import { carsAPI } from '../services/api';
import { FaSearch, FaCar, FaHandsHelping, FaAward, FaCalendarCheck } from 'react-icons/fa';

const Home = () => {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [latestCars, setLatestCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [brand, setBrand] = useState('');
  const [budget, setBudget] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featuredRes, latestRes] = await Promise.all([
          carsAPI.getFeatured(),
          carsAPI.getLatest(),
        ]);
        setFeaturedCars(featuredRes.data.data);
        setLatestCars(latestRes.data.data);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    let queryParams = [];
    if (searchQuery) queryParams.push(`search=${searchQuery}`);
    if (brand) queryParams.push(`brand=${brand}`);
    if (budget) queryParams.push(`maxPrice=${budget}`);
    
    navigate(`/cars?${queryParams.join('&')}`);
  };

  const brandsList = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia'];

  return (
    <Layout>
      {/* Hero Banner Section */}
      <section className="hero-gradient py-5 position-relative">
        <div className="hero-shape-1"></div>
        <div className="container py-5 position-relative z-1">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0 text-center text-lg-start">
              <span className="badge bg-primary-subtle text-primary mb-3 px-3 py-2 rounded-pill fw-semibold">
                ✨ TRUSTED USED CAR MARKETPLACE
              </span>
              <h1 className="display-4 fw-extrabold text-dark mb-4 lh-sm">
                Find Your Dream Car <br className="d-none d-md-block" />
                Easy, Fast & <span className="text-primary">Reliable</span>
              </h1>
              <p className="lead text-muted mb-4">
                Explore thousands of certified and high-quality new and used cars with transparent pricing, 
                instant support, and hassle-free booking.
              </p>
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                <Link to="/cars" className="btn btn-premium btn-premium-primary btn-lg shadow-sm">
                  Browse Inventory
                </Link>
                <Link to="/contact" className="btn btn-premium btn-premium-outline btn-lg">
                  Get In Touch
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=80"
                alt="Main Hero Car"
                className="img-fluid rounded-4 shadow-lg hover-zoom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Floating Quick Search Section */}
      <section className="container mb-5">
        <div className="floating-search-bar p-4">
          <form onSubmit={handleSearchSubmit} className="row g-3 align-items-center">
            <div className="col-md-4">
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0">
                  <FaSearch className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 py-3"
                  placeholder="Search brand, model, title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select py-3"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              >
                <option value="">Select Brand</option>
                {brandsList.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <select
                className="form-select py-3"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option value="">Budget (Max Price)</option>
                <option value="500000">Under ₹5 Lakh</option>
                <option value="1000000">Under ₹10 Lakh</option>
                <option value="1500000">Under ₹15 Lakh</option>
                <option value="2000000">Under ₹20 Lakh</option>
                <option value="3000000">Under ₹30 Lakh</option>
              </select>
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-premium btn-premium-primary py-3 w-100">
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end mb-4">
            <div>
              <span className="text-primary fw-bold text-uppercase tracking-wider small">Handpicked</span>
              <h2 className="fw-bold text-dark mt-1">Featured Cars</h2>
            </div>
            <Link to="/cars" className="btn btn-premium btn-premium-outline">
              View All Cars
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : featuredCars.length === 0 ? (
            <div className="text-center text-muted py-5">
              No featured cars found at the moment.
            </div>
          ) : (
            <div className="row g-4">
              {featuredCars.map((car) => (
                <div key={car._id} className="col-md-6 col-lg-3">
                  <CarCard car={car} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center max-w-lg mx-auto mb-5">
            <span className="text-primary fw-bold text-uppercase tracking-wider small">Benefits</span>
            <h2 className="fw-bold text-dark mt-1">Why Choose Ghar Ki Car?</h2>
            <p className="text-muted">We provide an end-to-end trustworthy premium experience for buying your perfect car.</p>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="d-inline-flex p-3 bg-primary-subtle text-primary rounded-circle mb-3">
                  <FaAward size={30} />
                </div>
                <h4 className="fw-bold">Certified Cars</h4>
                <p className="text-muted small">Every car in our inventory goes through a strict multi-point premium checklist verification.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="d-inline-flex p-3 bg-success-subtle text-success rounded-circle mb-3">
                  <FaHandsHelping size={30} />
                </div>
                <h4 className="fw-bold">Hassle Free Booking</h4>
                <p className="text-muted small">Book online instantly. Complete your details online and get transparent admin notifications.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="d-inline-flex p-3 bg-warning-subtle text-warning rounded-circle mb-3">
                  <FaCalendarCheck size={30} />
                </div>
                <h4 className="fw-bold">Instant Support</h4>
                <p className="text-muted small">Submit car-specific inquiries and receive rapid responses from our dedicated administration team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center max-w-lg mx-auto mb-5">
            <span className="text-primary fw-bold text-uppercase tracking-wider small">Testimonials</span>
            <h2 className="fw-bold text-dark mt-1">What Our Clients Say</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 bg-light rounded-4">
                <p className="text-muted small italic">"Bought a Maruti Swift through Ghar Ki Car. The inquiry responses were instant, and the condition of the car was exactly as described online!"</p>
                <div className="d-flex align-items-center gap-3 mt-3">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                    alt="Customer"
                    className="rounded-circle"
                    style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                  />
                  <div>
                    <h6 className="fw-bold mb-0">Rohan Sharma</h6>
                    <span className="text-muted small">Noida</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-light rounded-4">
                <p className="text-muted small italic">"Compare tool is highly robust. Allowed me to analyze features side-by-side easily. Fast booking confirmation and highly responsive admin support."</p>
                <div className="d-flex align-items-center gap-3 mt-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                    alt="Customer"
                    className="rounded-circle"
                    style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                  />
                  <div>
                    <h6 className="fw-bold mb-0">Priya Patel</h6>
                    <span className="text-muted small">Delhi</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-light rounded-4">
                <p className="text-muted small italic">"Transparency is 10/10. Admin managed all details professionally, and there were no hidden charges. Very premium platform architecture."</p>
                <div className="d-flex align-items-center gap-3 mt-3">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
                    alt="Customer"
                    className="rounded-circle"
                    style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                  />
                  <div>
                    <h6 className="fw-bold mb-0">Amit Verma</h6>
                    <span className="text-muted small">Gurugram</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
