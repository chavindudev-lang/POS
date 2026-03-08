import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiSave, FiX, FiTruck, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import vehicleService from '../services/vehicleService';
import customerService from '../services/customerService';
import { validateForm, validateRequired, validateVehicleNumber } from '../utils/validators';


const VehicleRegistration = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    vehicleNumber: '',
    make: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    vin: '',
    fuelType: 'petrol',
    transmission: 'automatic',
    customerId: '',
    mileage: 0,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchCustomers();
    if (id) fetchVehicle();
  }, [id]);

  const fetchCustomers = async () => {
    try {
      const response = await customerService.getCustomers();
      setCustomers(response.data || []);
    } catch (error) {
      console.error('Fetch customers error:', error);
    }
  };

  const fetchVehicle = async () => {
    try {
      const response = await vehicleService.getVehicleById(id);
      setFormData(response.data);
    } catch (error) {
      toast.error('Failed to load vehicle');
      navigate('/vehicles');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateForm(formData, {
      vehicleNumber: validateVehicleNumber,
      make: validateRequired,
      model: validateRequired,
      customerId: validateRequired,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      toast.error('Please fix the form errors');
      return;
    }

    try {
      setLoading(true);
      if (id) {
        await vehicleService.updateVehicle(id, formData);
        toast.success('Vehicle updated successfully');
      } else {
        await vehicleService.createVehicle(formData);
        toast.success('Vehicle registered successfully');
      }
      navigate('/vehicles');
    } catch (error) {
      toast.error('Failed to save vehicle');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">{id ? 'Edit Vehicle' : 'Register Vehicle'}</h1>
          <p className="page-subtitle">Vehicle information</p>
        </div>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-section">
            <h3 className="section-title"><FiTruck /> Vehicle Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Vehicle Number *</label>
                <input type="text" name="vehicleNumber" className={`form-input ${errors.vehicleNumber ? 'error' : ''}`} value={formData.vehicleNumber} onChange={handleChange} placeholder="ABC-1234" />
                {errors.vehicleNumber && <span className="error-message">{errors.vehicleNumber}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Make *</label>
                <input type="text" name="make" className={`form-input ${errors.make ? 'error' : ''}`} value={formData.make} onChange={handleChange} placeholder="Toyota" />
              </div>
              <div className="form-group">
                <label className="form-label">Model *</label>
                <input type="text" name="model" className={`form-input ${errors.model ? 'error' : ''}`} value={formData.model} onChange={handleChange} placeholder="Camry" />
              </div>
              <div className="form-group">
                <label className="form-label">Year</label>
                <input type="number" name="year" className="form-input" value={formData.year} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Color</label>
                <input type="text" name="color" className="form-input" value={formData.color} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">VIN</label>
                <input type="text" name="vin" className="form-input" value={formData.vin} onChange={handleChange} maxLength="17" />
              </div>
              <div className="form-group">
                <label className="form-label">Fuel Type</label>
                <select name="fuelType" className="form-select" value={formData.fuelType} onChange={handleChange}>
                  <option value="petrol">Petrol</option>
                  <option value="diesel">Diesel</option>
                  <option value="electric">Electric</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Transmission</label>
                <select name="transmission" className="form-select" value={formData.transmission} onChange={handleChange}>
                  <option value="automatic">Automatic</option>
                  <option value="manual">Manual</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Mileage</label>
                <input type="number" name="mileage" className="form-input" value={formData.mileage} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title"><FiUser /> Owner Information</h3>
            <div className="form-grid">
              <div className="form-group full-width">
                <label className="form-label">Select Owner *</label>
                <select name="customerId" className={`form-select ${errors.customerId ? 'error' : ''}`} value={formData.customerId} onChange={handleChange}>
                  <option value="">Choose customer...</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.firstName} {customer.lastName}
                    </option>
                  ))}
                </select>
                {errors.customerId && <span className="error-message">{errors.customerId}</span>}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => navigate('/vehicles')}>
              <FiX /> Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <FiSave /> {loading ? 'Saving...' : 'Save Vehicle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VehicleRegistration;