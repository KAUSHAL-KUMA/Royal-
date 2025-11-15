import { useState, useEffect } from 'react';
import { himalayanAPI } from '../services/api';
import BikeCard from './BikeCard';
import BikeForm from './BikeForm';
import BikeDetails from './BikeDetails';
import './BikeList.css';

const BikeList = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingBike, setEditingBike] = useState(null);
  const [selectedBike, setSelectedBike] = useState(null);
  const [filter, setFilter] = useState('all');
  const [variantFilter, setVariantFilter] = useState('all');

  useEffect(() => {
    fetchBikes();
  }, [filter, variantFilter]);

  const fetchBikes = async () => {
    try {
      setLoading(true);
      let response;
      
      if (filter !== 'all') {
        response = await himalayanAPI.getByAvailability(filter);
      } else if (variantFilter !== 'all') {
        response = await himalayanAPI.getByVariant(variantFilter);
      } else {
        response = await himalayanAPI.getAll();
      }
      
      setBikes(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch bikes');
      console.error('Error fetching bikes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingBike(null);
    setShowForm(true);
  };

  const handleEdit = (bike) => {
    setEditingBike(bike);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this bike?')) {
      try {
        await himalayanAPI.delete(id);
        fetchBikes();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete bike');
      }
    }
  };

  const handleView = async (id) => {
    try {
      const response = await himalayanAPI.getById(id);
      setSelectedBike(response.data.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to fetch bike details');
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingBike(null);
    fetchBikes();
  };

  const handleDetailsClose = () => {
    setSelectedBike(null);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading bikes...</p>
      </div>
    );
  }

  return (
    <div className="bike-list-container">
      <div className="bike-list-header">
        <h1>Royal Enfield Himalayan</h1>
        <button className="btn btn-create" onClick={handleCreate}>
          + Add New Bike
        </button>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>Availability:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="Available">Available</option>
            <option value="Out of Stock">Out of Stock</option>
            <option value="Upcoming">Upcoming</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Variant:</label>
          <select value={variantFilter} onChange={(e) => setVariantFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="Himalayan 450">Himalayan 450</option>
            <option value="Himalayan 411">Himalayan 411</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {bikes.length === 0 ? (
        <div className="empty-state">
          <p>No bikes found. Create your first bike!</p>
        </div>
      ) : (
        <div className="bike-grid">
          {bikes.map((bike) => (
            <BikeCard
              key={bike._id}
              bike={bike}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {showForm && (
        <BikeForm
          bike={editingBike}
          onClose={handleFormClose}
        />
      )}

      {selectedBike && (
        <BikeDetails
          bike={selectedBike}
          onClose={handleDetailsClose}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
};

export default BikeList;

