import './BikeDetails.css';

const BikeDetails = ({ bike, onClose, onEdit }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="details-modal" onClick={(e) => e.stopPropagation()}>
        <div className="details-header">
          <h2>{bike.name} - {bike.variant}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="details-content">
          {bike.images && bike.images.length > 0 && (
            <div className="details-images">
              {bike.images.map((img, index) => (
                <img key={index} src={img.url} alt={img.alt || bike.name} />
              ))}
            </div>
          )}

          <div className="details-section">
            <div className="price-section">
              <span className="price-label">Price</span>
              <span className="price-value">{formatPrice(bike.price)}</span>
            </div>
            <div className="availability-section">
              <span className={`availability-badge ${bike.availability.toLowerCase().replace(' ', '-')}`}>
                {bike.availability}
              </span>
              {bike.stock > 0 && (
                <span className="stock-badge">Stock: {bike.stock}</span>
              )}
            </div>
          </div>

          <div className="details-section">
            <h3>Description</h3>
            <p>{bike.description}</p>
          </div>

          <div className="details-section">
            <h3>Engine Specifications</h3>
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Engine Capacity</span>
                <span className="spec-value">{bike.engine.cc}cc</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Power</span>
                <span className="spec-value">{bike.engine.power}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Torque</span>
                <span className="spec-value">{bike.engine.torque}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Cooling</span>
                <span className="spec-value">{bike.engine.cooling}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Mileage</span>
                <span className="spec-value">{bike.mileage}</span>
              </div>
            </div>
          </div>

          {bike.specifications && (
            <>
              <div className="details-section">
                <h3>Dimensions</h3>
                <div className="specs-grid">
                  {bike.specifications.dimensions && (
                    <>
                      <div className="spec-item">
                        <span className="spec-label">Length</span>
                        <span className="spec-value">{bike.specifications.dimensions.length}</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-label">Width</span>
                        <span className="spec-value">{bike.specifications.dimensions.width}</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-label">Height</span>
                        <span className="spec-value">{bike.specifications.dimensions.height}</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-label">Wheelbase</span>
                        <span className="spec-value">{bike.specifications.dimensions.wheelbase}</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-label">Ground Clearance</span>
                        <span className="spec-value">{bike.specifications.dimensions.groundClearance}</span>
                      </div>
                    </>
                  )}
                  {bike.specifications.weight && (
                    <div className="spec-item">
                      <span className="spec-label">Weight</span>
                      <span className="spec-value">{bike.specifications.weight}</span>
                    </div>
                  )}
                  {bike.specifications.fuelCapacity && (
                    <div className="spec-item">
                      <span className="spec-label">Fuel Capacity</span>
                      <span className="spec-value">{bike.specifications.fuelCapacity}</span>
                    </div>
                  )}
                </div>
              </div>

              {bike.specifications.tyres && (
                <div className="details-section">
                  <h3>Tyres</h3>
                  <div className="specs-grid">
                    <div className="spec-item">
                      <span className="spec-label">Front</span>
                      <span className="spec-value">{bike.specifications.tyres.front}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Rear</span>
                      <span className="spec-value">{bike.specifications.tyres.rear}</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {bike.colors && bike.colors.length > 0 && (
            <div className="details-section">
              <h3>Available Colors</h3>
              <div className="colors-list">
                {bike.colors.map((color, index) => (
                  <div key={index} className="color-item">
                    <div
                      className="color-swatch"
                      style={{ backgroundColor: color.hexCode }}
                    />
                    <span>{color.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {bike.features && bike.features.length > 0 && (
            <div className="details-section">
              <h3>Features</h3>
              <ul className="features-list">
                {bike.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="details-actions">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button className="btn btn-primary" onClick={() => onEdit(bike)}>
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeDetails;

