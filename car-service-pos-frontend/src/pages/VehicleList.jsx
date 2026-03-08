import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch, FiEdit, FiTrash2, FiTruck } from 'react-icons/fi';
import { toast } from 'react-toastify';
import vehicleService from '../services/vehicleService';
import { useDebounce } from '../hooks/useDebounce';
import { formatDate } from '../utils/formatters';


const VehicleList = () => {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    fetchVehicles();
  }, [debouncedSearch]);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const response = await vehicleService.getVehicles({ search: debouncedSearch });
      setVehicles(response.data || []);
    } catch (error) {
      toast.error('Failed to load vehicles');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await vehicleService.deleteVehicle(id);
      toast.success('Vehicle deleted successfully');
      fetchVehicles();
    } catch (error) {
      toast.error('Failed to delete vehicle');
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Vehicles</h1>
          <p className="page-subtitle">Manage registered vehicles</p>
        </div>
        <Link to="/vehicles/new" className="btn btn-primary">
          <FiPlus /> Add Vehicle
        </Link>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <FiSearch />
          <input type="text" placeholder="Search vehicles..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading vehicles...</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Owner</th>
                <th>Make/Model</th>
                <th>Year</th>
                <th>Last Service</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <motion.tr key={vehicle.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <td>
                    <div className="vehicle-cell">
                      <FiTruck />
                      <span>{vehicle.vehicleNumber}</span>
                    </div>
                  </td>
                  <td>{vehicle.customerName}</td>
                  <td>{vehicle.make} {vehicle.model}</td>
                  <td>{vehicle.year}</td>
                  <td>{vehicle.lastService ? formatDate(vehicle.lastService) : 'Never'}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn edit" onClick={() => navigate(`/vehicles/edit/${vehicle.id}`)} title="Edit">
                        <FiEdit />
                      </button>
                      <button className="action-btn delete" onClick={() => handleDelete(vehicle.id)} title="Delete">
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default VehicleList;