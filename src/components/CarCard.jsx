import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { formatPrice, fuelTypeColor, getCarImage } from '../utils/helpers';
import { FaGasPump, FaCogs, FaCalendarAlt, FaExchangeAlt, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const CarCard = ({ car }) => {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  const handleCompareClick = (e) => {
    e.preventDefault();
    if (isInCompare(car._id)) {
      removeFromCompare(car._id);
    } else {
      addToCompare(car);
    }
  };

  const isCompared = isInCompare(car._id);

  return (
    <div className="card premium-card h-100">
      <div className="position-relative overflow-hidden aspect-ratio-4x3">
        <img
          src={getCarImage(car.images)}
          alt={car.title}
          className="card-img-top hover-zoom w-100 h-100"
          style={{ objectFit: 'cover' }}
        />
        
        {car.featured && (
          <span className="badge bg-warning text-dark badge-overlay shadow-sm fw-bold">
            FEATURED
          </span>
        )}

        <span
          className="badge text-white featured-overlay shadow-sm"
          style={{ backgroundColor: fuelTypeColor(car.fuelType) }}
        >
          {car.fuelType}
        </span>
      </div>

      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className="text-primary fw-bold text-uppercase tracking-wider small">{car.brand}</span>
          <div className="d-flex align-items-center gap-1">
            {car.availability ? (
              <span className="text-success small d-flex align-items-center gap-1 fw-medium">
                <FaCheckCircle /> Available
              </span>
            ) : (
              <span className="text-danger small d-flex align-items-center gap-1 fw-medium">
                <FaTimesCircle /> Sold Out
              </span>
            )}
          </div>
        </div>

        <h5 className="card-title fw-bold text-dark mb-3 text-truncate">
          <Link to={`/cars/${car._id}`} className="text-decoration-none text-dark hover-primary">
            {car.title}
          </Link>
        </h5>

        <div className="row g-2 mb-4 text-muted small bg-light p-2 rounded-3">
          <div className="col-4 d-flex align-items-center gap-1">
            <FaCalendarAlt className="text-secondary" />
            <span>{car.year}</span>
          </div>
          <div className="col-4 d-flex align-items-center gap-1 text-truncate">
            <FaGasPump className="text-secondary" />
            <span>{car.fuelType}</span>
          </div>
          <div className="col-4 d-flex align-items-center gap-1">
            <FaCogs className="text-secondary" />
            <span className="text-truncate">{car.transmission}</span>
          </div>
        </div>

        <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between">
          <div>
            <span className="text-muted small d-block">Price</span>
            <span className="text-primary fw-extrabold fs-4">{formatPrice(car.price)}</span>
          </div>
          
          <div className="d-flex gap-2">
            <button
              onClick={handleCompareClick}
              className={`btn btn-sm rounded-circle d-flex align-items-center justify-content-center ${
                isCompared ? 'btn-warning text-dark' : 'btn-outline-secondary'
              }`}
              style={{ width: '38px', height: '38px' }}
              title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
            >
              <FaExchangeAlt />
            </button>
            <Link to={`/cars/${car._id}`} className="btn btn-premium btn-premium-primary btn-sm px-3 py-2">
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
