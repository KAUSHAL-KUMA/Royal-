import { useState } from 'react';
import './BikeCard.css';

const BikeCard = ({ bike, onView, onEdit, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bike-card">
      <div className="bike-card-image">
        {bike.images && bike.images.length > 0 ? (
          <img src={bike.images[0].url} alt={bike.images[0].alt || bike.name} />
        ) : (
          <div className="bike-card-placeholder">
            <span>No Image</span>
          </div>
        )}
        <div className="bike-card-badge">{bike.variant}</div>
      </div>
      
      <div className="bike-card-content">
        <h3 className="bike-card-title">{bike.name}</h3>
        <p className="bike-card-price">{formatPrice(bike.price)}</p>
        
        <div className="bike-card-specs">
          <div className="spec-item">
            <span className="spec-label">Engine:</span>
            <span className="spec-value">{bike.engine.cc}cc</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Power:</span>
            <span className="spec-value">{bike.engine.power}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Mileage:</span>
            <span className="spec-value">{bike.mileage}</span>
          </div>
        </div>

        <div className="bike-card-availability">
          <span className={`availability-badge ${bike.availability.toLowerCase().replace(' ', '-')}`}>
            {bike.availability}
          </span>
          {bike.stock > 0 && (
            <span className="stock-info">Stock: {bike.stock}</span>
          )}
        </div>

        <div className="bike-card-actions">
          <button className="btn btn-primary" onClick={() => onView(bike._id)}>
            View Details
          </button>
          <div className="action-menu">
            <button 
              className="btn btn-icon" 
              onClick={() => setShowActions(!showActions)}
            >
              ⋮
            </button>
            {showActions && (
              <div className="action-dropdown">
                <button onClick={() => { onEdit(bike); setShowActions(false); }}>
                  Edit
                </button>
                <button onClick={() => { onDelete(bike._id); setShowActions(false); }}>
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeCard;

