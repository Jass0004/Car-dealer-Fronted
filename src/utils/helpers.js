// Format price in INR
export const formatPrice = (price) => {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} Lakh`;
  } else {
    return `₹${price.toLocaleString('en-IN')}`;
  }
};

// Format number with commas
export const formatNumber = (num) => {
  return num?.toLocaleString('en-IN') || '0';
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Get placeholder car image
export const getCarImage = (images) => {
  if (images && images.length > 0) {
    return images[0];
  }
  return 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=600&fit=crop';
};

// Fuel type badge colors
export const fuelTypeColor = (fuelType) => {
  const colors = {
    Petrol: '#e74c3c',
    Diesel: '#2c3e50',
    Electric: '#27ae60',
    Hybrid: '#3498db',
    CNG: '#f39c12',
  };
  return colors[fuelType] || '#6c757d';
};

// Status badge colors
export const statusColor = (status) => {
  const colors = {
    pending: '#ffc107',
    reviewed: '#17a2b8',
    resolved: '#28a745',
    confirmed: '#28a745',
    cancelled: '#dc3545',
    completed: '#6f42c1',
    unread: '#ffc107',
    read: '#17a2b8',
    replied: '#28a745',
  };
  return colors[status] || '#6c757d';
};
