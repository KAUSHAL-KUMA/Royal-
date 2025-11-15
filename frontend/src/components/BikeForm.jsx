import { useState, useEffect } from 'react';
import { himalayanAPI } from '../services/api';
import './BikeForm.css';

const BikeForm = ({ bike, onClose }) => {
  const [formData, setFormData] = useState({
    name: 'Himalayan',
    variant: 'Himalayan 450',
    price: '',
    description: '',
    engine: {
      cc: '',
      power: '',
      torque: '',
      cooling: 'Liquid Cooled'
    },
    mileage: '',
    colors: [{ name: '', hexCode: '#000000' }],
    images: [{ url: '', alt: 'Himalayan Bike' }],
    specifications: {
      dimensions: {
        length: '',
        width: '',
        height: '',
        wheelbase: '',
        groundClearance: ''
      },
      weight: '',
      fuelCapacity: '',
      transmission: '6 Speed Manual',
      brakes: {
        front: 'Disc',
        rear: 'Disc'
      },
      suspension: {
        front: 'Telescopic Fork',
        rear: 'Monoshock'
      },
      tyres: {
        front: '',
        rear: ''
      }
    },
    features: [''],
    availability: 'Available',
    stock: 0
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (bike) {
      setFormData(bike);
    }
  }, [bike]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const parts = name.split('.');
      setFormData(prev => {
        const newData = { ...prev };
        let current = newData;
        
        for (let i = 0; i < parts.length - 1; i++) {
          if (!current[parts[i]]) {
            current[parts[i]] = {};
          }
          current[parts[i]] = { ...current[parts[i]] };
          current = current[parts[i]];
        }
        
        current[parts[parts.length - 1]] = value;
        return newData;
      });
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleArrayChange = (field, index, subField, value) => {
    setFormData(prev => {
      const newArray = [...prev[field]];
      if (subField) {
        newArray[index] = { ...newArray[index], [subField]: value };
      } else {
        newArray[index] = value;
      }
      return { ...prev, [field]: newArray };
    });
  };

  const addArrayItem = (field, defaultValue) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], defaultValue]
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Clean up empty strings in arrays
      const cleanedData = {
        ...formData,
        colors: formData.colors.filter(c => c.name.trim() !== ''),
        images: formData.images.filter(img => img.url.trim() !== ''),
        features: formData.features.filter(f => f.trim() !== ''),
        price: Number(formData.price),
        engine: {
          ...formData.engine,
          cc: Number(formData.engine.cc)
        },
        stock: Number(formData.stock)
      };

      if (bike) {
        await himalayanAPI.update(bike._id, cleanedData);
      } else {
        await himalayanAPI.create(cleanedData);
      }
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Failed to save bike');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{bike ? 'Edit Bike' : 'Add New Bike'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="bike-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-section">
            <h3>Basic Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Variant</label>
                <select name="variant" value={formData.variant} onChange={handleChange} required>
                  <option value="Himalayan 450">Himalayan 450</option>
                  <option value="Himalayan 411">Himalayan 411</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Availability</label>
                <select name="availability" value={formData.availability} onChange={handleChange}>
                  <option value="Available">Available</option>
                  <option value="Out of Stock">Out of Stock</option>
                  <option value="Upcoming">Upcoming</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Engine Specifications</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Engine CC</label>
                <input
                  type="number"
                  name="engine.cc"
                  value={formData.engine.cc}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Power</label>
                <input
                  type="text"
                  name="engine.power"
                  value={formData.engine.power}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Torque</label>
                <input
                  type="text"
                  name="engine.torque"
                  value={formData.engine.torque}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Mileage</label>
                <input
                  type="text"
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Colors</h3>
            {formData.colors.map((color, index) => (
              <div key={index} className="form-row">
                <div className="form-group">
                  <label>Color Name</label>
                  <input
                    type="text"
                    value={color.name}
                    onChange={(e) => handleArrayChange('colors', index, 'name', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Hex Code</label>
                  <input
                    type="color"
                    value={color.hexCode}
                    onChange={(e) => handleArrayChange('colors', index, 'hexCode', e.target.value)}
                  />
                </div>
                {formData.colors.length > 1 && (
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeArrayItem('colors', index)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn-add"
              onClick={() => addArrayItem('colors', { name: '', hexCode: '#000000' })}
            >
              + Add Color
            </button>
          </div>

          <div className="form-section">
            <h3>Images</h3>
            {formData.images.map((image, index) => (
              <div key={index} className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Image URL</label>
                  <input
                    type="url"
                    value={image.url}
                    onChange={(e) => handleArrayChange('images', index, 'url', e.target.value)}
                  />
                </div>
                {formData.images.length > 1 && (
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeArrayItem('images', index)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn-add"
              onClick={() => addArrayItem('images', { url: '', alt: 'Himalayan Bike' })}
            >
              + Add Image
            </button>
          </div>

          <div className="form-section">
            <h3>Dimensions</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Length</label>
                <input
                  type="text"
                  name="specifications.dimensions.length"
                  value={formData.specifications.dimensions.length}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Width</label>
                <input
                  type="text"
                  name="specifications.dimensions.width"
                  value={formData.specifications.dimensions.width}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Height</label>
                <input
                  type="text"
                  name="specifications.dimensions.height"
                  value={formData.specifications.dimensions.height}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Weight</label>
                <input
                  type="text"
                  name="specifications.weight"
                  value={formData.specifications.weight}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Fuel Capacity</label>
              <input
                type="text"
                name="specifications.fuelCapacity"
                value={formData.specifications.fuelCapacity}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Features</h3>
            {formData.features.map((feature, index) => (
              <div key={index} className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleArrayChange('features', index, null, e.target.value)}
                    placeholder="Enter feature"
                  />
                </div>
                {formData.features.length > 1 && (
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeArrayItem('features', index)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn-add"
              onClick={() => addArrayItem('features', '')}
            >
              + Add Feature
            </button>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-submit" disabled={loading}>
              {loading ? 'Saving...' : bike ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BikeForm;

