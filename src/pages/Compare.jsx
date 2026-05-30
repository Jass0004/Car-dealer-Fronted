import Layout from '../layouts/Layout';
import { useCompare } from '../context/CompareContext';
import { formatPrice, getCarImage } from '../utils/helpers';
import { FaTrash, FaCheck, FaTimes, FaExchangeAlt, FaCar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Compare = () => {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  return (
    <Layout>
      <div className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-5 gap-3">
          <div>
            <span className="text-primary fw-bold text-uppercase tracking-wider small">Analysis</span>
            <h2 className="fw-bold text-dark mt-1">Compare Vehicles</h2>
            <p className="text-muted mb-0">Compare up to 4 selected cars side by side to make the best purchase choice.</p>
          </div>
          {compareList.length > 0 && (
            <button onClick={clearCompare} className="btn btn-outline-danger rounded-pill px-4">
              Clear Comparison List
            </button>
          )}
        </div>

        {compareList.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm my-4">
            <div className="d-inline-flex p-4 bg-primary-subtle text-primary rounded-circle mb-4">
              <FaExchangeAlt size={48} />
            </div>
            <h3 className="fw-bold">No Vehicles Selected</h3>
            <p className="text-muted max-w-sm mx-auto mb-4">
              Browse through our car listings inventory and click the compare icon on cards to view detailed analysis comparisons here.
            </p>
            <Link to="/cars" className="btn btn-premium btn-premium-primary px-4 py-3">
              Explore Car Inventory
            </Link>
          </div>
        ) : (
          <div className="table-responsive bg-white rounded-4 shadow-sm p-3">
            <table className="table table-bordered align-middle text-center mb-0" style={{ minWidth: '800px' }}>
              <thead>
                <tr className="bg-light">
                  <th style={{ width: '200px' }} className="text-start ps-4 fw-bold text-muted">Feature</th>
                  {compareList.map((car) => (
                    <th key={car._id} style={{ width: '250px' }} className="position-relative">
                      <button
                        onClick={() => removeFromCompare(car._id)}
                        className="btn btn-danger btn-sm rounded-circle position-absolute"
                        style={{ top: '10px', right: '10px', width: '30px', height: '30px', padding: 0 }}
                        title="Remove"
                      >
                        <FaTrash size={12} />
                      </button>
                      <div className="px-3 pt-3">
                        <img
                          src={getCarImage(car.images)}
                          alt={car.title}
                          className="img-fluid rounded-3 mb-3"
                          style={{ height: '120px', objectFit: 'cover', width: '100%' }}
                        />
                        <h6 className="fw-bold text-dark mb-1 text-truncate">{car.title}</h6>
                        <span className="text-primary fw-extrabold fs-5 d-block mb-2">{formatPrice(car.price)}</span>
                        <Link to={`/cars/${car._id}`} className="btn btn-sm btn-outline-primary rounded-pill px-3 mb-2">
                          View details
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Brand</td>
                  {compareList.map((car) => (
                    <td key={car._id} className="fw-bold">{car.brand}</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Model</td>
                  {compareList.map((car) => (
                    <td key={car._id}>{car.model}</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Model Year</td>
                  {compareList.map((car) => (
                    <td key={car._id} className="fw-bold">{car.year}</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Fuel Type</td>
                  {compareList.map((car) => (
                    <td key={car._id}>
                      <span className="badge bg-secondary-subtle text-dark">{car.fuelType}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Transmission</td>
                  {compareList.map((car) => (
                    <td key={car._id} className="fw-bold">{car.transmission}</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Mileage</td>
                  {compareList.map((car) => (
                    <td key={car._id}>{car.mileage.toLocaleString('en-IN')} km</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Seating Capacity</td>
                  {compareList.map((car) => (
                    <td key={car._id}>{car.seatingCapacity || 5} Seater</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Engine</td>
                  {compareList.map((car) => (
                    <td key={car._id}>{car.engineCC > 0 ? `${car.engineCC} CC` : 'Electric'}</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Color</td>
                  {compareList.map((car) => (
                    <td key={car._id}>{car.color}</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-start ps-4 fw-semibold text-muted">Availability</td>
                  {compareList.map((car) => (
                    <td key={car._id}>
                      {car.availability ? (
                        <span className="text-success fw-medium"><FaCheck /> Available</span>
                      ) : (
                        <span className="text-danger fw-medium"><FaTimes /> Sold</span>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Compare;
