import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../layouts/Layout';
import CarCard from '../components/CarCard';
import { carsAPI } from '../services/api';
import { FaFilter, FaRedoAlt } from 'react-icons/fa';

const CarListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [brands, setBrands] = useState([]);
  
  // Pagination & counts
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
  });

  // State from URL
  const page = searchParams.get('page') || '1';
  const search = searchParams.get('search') || '';
  const brand = searchParams.get('brand') || '';
  const fuelType = searchParams.get('fuelType') || '';
  const transmission = searchParams.get('transmission') || '';
  const bodyType = searchParams.get('bodyType') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const minYear = searchParams.get('minYear') || '';
  const maxYear = searchParams.get('maxYear') || '';
  const sort = searchParams.get('sort') || '-createdAt';

  useEffect(() => {
    // Get brands list
    const fetchBrands = async () => {
      try {
        const { data } = await carsAPI.getBrands();
        setBrands(data.data);
      } catch (err) {
        console.error('Error fetching brands:', err);
      }
    };
    fetchBrands();
  }, []);

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true);
      try {
        const params = {
          page,
          limit: 9,
          search,
          brand,
          fuelType,
          transmission,
          bodyType,
          minPrice,
          maxPrice,
          minYear,
          maxYear,
          sort,
        };
        const { data } = await carsAPI.getAll(params);
        setCars(data.data.cars);
        setPagination(data.data.pagination);
      } catch (err) {
        console.error('Error fetching cars:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, [searchParams]);

  const updateFilters = (newParams) => {
    const current = {};
    searchParams.forEach((val, key) => {
      current[key] = val;
    });
    const updated = { ...current, ...newParams, page: '1' };
    
    // Clean empty values
    Object.keys(updated).forEach((key) => {
      if (!updated[key]) delete updated[key];
    });
    
    setSearchParams(updated);
  };

  const handleClearFilters = () => {
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    updateFilters({ page: String(newPage) });
  };

  const fuelTypesList = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'];
  const transmissionsList = ['Manual', 'Automatic'];
  const bodyTypesList = ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Convertible', 'Wagon', 'Van', 'Truck', 'Other'];

  return (
    <Layout>
      <div className="container py-5">
        <div className="row">
          
          {/* Filter Sidebar */}
          <div className="col-lg-3 mb-4 mb-lg-0">
            <div className="card shadow-sm border-0 rounded-4 p-4 sticky-top" style={{ top: '90px', zIndex: 5 }}>
              <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom">
                <h5 className="fw-bold mb-0 d-flex align-items-center gap-2">
                  <FaFilter className="text-primary" /> Filters
                </h5>
                <button
                  onClick={handleClearFilters}
                  className="btn btn-outline-secondary btn-sm rounded-pill d-flex align-items-center gap-1"
                >
                  <FaRedoAlt size={12} /> Clear
                </button>
              </div>

              {/* Search filter input */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Keyword Search</label>
                <input
                  type="text"
                  className="form-control rounded-3"
                  placeholder="e.g. Swift, Sedan..."
                  value={search}
                  onChange={(e) => updateFilters({ search: e.target.value })}
                />
              </div>

              {/* Brand Select */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Brand</label>
                <select
                  className="form-select rounded-3"
                  value={brand}
                  onChange={(e) => updateFilters({ brand: e.target.value })}
                >
                  <option value="">All Brands</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Fuel Type */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Fuel Type</label>
                <select
                  className="form-select rounded-3"
                  value={fuelType}
                  onChange={(e) => updateFilters({ fuelType: e.target.value })}
                >
                  <option value="">All Fuel Types</option>
                  {fuelTypesList.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              {/* Transmission */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Transmission</label>
                <select
                  className="form-select rounded-3"
                  value={transmission}
                  onChange={(e) => updateFilters({ transmission: e.target.value })}
                >
                  <option value="">All Transmissions</option>
                  {transmissionsList.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Body Type */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Body Type</label>
                <select
                  className="form-select rounded-3"
                  value={bodyType}
                  onChange={(e) => updateFilters({ bodyType: e.target.value })}
                >
                  <option value="">All Body Types</option>
                  {bodyTypesList.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Price Range (₹)</label>
                <div className="row g-2">
                  <div className="col">
                    <input
                      type="number"
                      className="form-control rounded-3"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => updateFilters({ minPrice: e.target.value })}
                    />
                  </div>
                  <div className="col">
                    <input
                      type="number"
                      className="form-control rounded-3"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => updateFilters({ maxPrice: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Model Year Range */}
              <div className="mb-2">
                <label className="form-label small fw-semibold text-muted">Model Year</label>
                <div className="row g-2">
                  <div className="col">
                    <input
                      type="number"
                      className="form-control rounded-3"
                      placeholder="Min"
                      value={minYear}
                      onChange={(e) => updateFilters({ minYear: e.target.value })}
                    />
                  </div>
                  <div className="col">
                    <input
                      type="number"
                      className="form-control rounded-3"
                      placeholder="Max"
                      value={maxYear}
                      onChange={(e) => updateFilters({ maxYear: e.target.value })}
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Cars Grid */}
          <div className="col-lg-9">
            
            {/* Sorting Header */}
            <div className="card shadow-sm border-0 rounded-4 p-3 mb-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                <div>
                  <h6 className="mb-0 text-muted fw-medium">
                    Showing <span className="text-dark fw-bold">{cars.length}</span> of{' '}
                    <span className="text-dark fw-bold">{pagination.total}</span> cars
                  </h6>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span className="small text-muted text-nowrap">Sort By:</span>
                  <select
                    className="form-select form-select-sm rounded-pill px-3"
                    value={sort}
                    onChange={(e) => updateFilters({ sort: e.target.value })}
                  >
                    <option value="-createdAt">Newest First</option>
                    <option value="price">Price: Low to High</option>
                    <option value="-price">Price: High to Low</option>
                    <option value="-year">Year: Newer First</option>
                    <option value="mileage">Mileage: Low to High</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List or spinner */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : cars.length === 0 ? (
              <div className="text-center py-5 bg-white rounded-4 shadow-sm my-4">
                <img
                  src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&fit=crop"
                  alt="No cars found"
                  className="img-fluid rounded-circle mb-3 border border-secondary"
                  style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                />
                <h4 className="fw-bold">No Match Found</h4>
                <p className="text-muted small">No cars match your current filters. Try relaxing your parameters.</p>
                <button onClick={handleClearFilters} className="btn btn-premium btn-premium-primary mt-2">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="row g-4">
                  {cars.map((car) => (
                    <div key={car._id} className="col-md-6 col-lg-4 animate-fade-in">
                      <CarCard car={car} />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.pages > 1 && (
                  <nav className="d-flex justify-content-center mt-5">
                    <ul className="pagination gap-2 border-0">
                      <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                        <button
                          className="page-link rounded-circle d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                          onClick={() => handlePageChange(pagination.page - 1)}
                        >
                          &laquo;
                        </button>
                      </li>
                      {[...Array(pagination.pages)].map((_, i) => (
                        <li key={i} className={`page-item ${pagination.page === i + 1 ? 'active' : ''}`}>
                          <button
                            className="page-link rounded-circle d-flex align-items-center justify-content-center"
                            style={{ width: '40px', height: '40px' }}
                            onClick={() => handlePageChange(i + 1)}
                          >
                            {i + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${pagination.page === pagination.pages ? 'disabled' : ''}`}>
                        <button
                          className="page-link rounded-circle d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                          onClick={() => handlePageChange(pagination.page + 1)}
                        >
                          &raquo;
                        </button>
                      </li>
                    </ul>
                  </nav>
                )}
              </>
            )}

          </div>

        </div>
      </div>
    </Layout>
  );
};

export default CarListing;
