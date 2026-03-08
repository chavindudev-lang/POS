import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiSave, FiX, FiUser, FiBriefcase } from 'react-icons/fi';
import { toast } from 'react-toastify';
import employeeService from '../services/employeeService';
import { validateForm, validateRequired, validatePhone } from '../utils/validators';

const EmployeeRegistration = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    position: '',
    department: '',
    joinDate: '',
    employmentType: 'full-time',
    workingHours: 8,
    hourlyRate: 0,
    status: 'active',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const response = await employeeService.getEmployeeById(id);
      if (response.data) setFormData(response.data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load employee');
      navigate('/employees');
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    });
    if (errors[name]) setErrors({ ...errors, [name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = validateForm(formData, {
      firstName: validateRequired,
      lastName: validateRequired,
      phone: validatePhone,
      position: validateRequired,
      joinDate: validateRequired,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      toast.error('Please fix the form errors');
      return;
    }

    try {
      setLoading(true);
      if (id) {
        await employeeService.updateEmployee(id, formData);
        toast.success('Employee updated successfully');
      } else {
        await employeeService.createEmployee(formData);
        toast.success('Employee created successfully');
      }
      navigate('/employees');
    } catch (error) {
      console.error(error);
      toast.error('Failed to save employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">{id ? 'Edit Employee' : 'New Employee'}</h1>
          <p className="page-subtitle">Employee information</p>
        </div>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="registration-form">

          <div className="form-section">
            <h3 className="section-title"><FiUser /> Personal Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  value={formData.firstName}
                  onChange={handleChange}
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  value={formData.lastName}
                  onChange={handleChange}
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title"><FiBriefcase /> Employment Details</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Position *</label>
                <input
                  type="text"
                  name="position"
                  className={`form-input ${errors.position ? 'error' : ''}`}
                  value={formData.position}
                  onChange={handleChange}
                />
                {errors.position && <span className="error-message">{errors.position}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Department</label>
                <input
                  type="text"
                  name="department"
                  className="form-input"
                  value={formData.department}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Join Date *</label>
                <input
                  type="date"
                  name="joinDate"
                  className={`form-input ${errors.joinDate ? 'error' : ''}`}
                  value={formData.joinDate}
                  onChange={handleChange}
                />
                {errors.joinDate && <span className="error-message">{errors.joinDate}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Employment Type</label>
                <select
                  name="employmentType"
                  className="form-select"
                  value={formData.employmentType}
                  onChange={handleChange}
                >
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Working Hours/Day</label>
                <input
                  type="number"
                  name="workingHours"
                  className="form-input"
                  value={formData.workingHours}
                  onChange={handleChange}
                  min="0"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Hourly Rate ($)</label>
                <input
                  type="number"
                  step="0.01"
                  name="hourlyRate"
                  className="form-input"
                  value={formData.hourlyRate}
                  onChange={handleChange}
                  min="0"
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => navigate('/employees')}>
              <FiX /> Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : <><FiSave /> Save Employee</>}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EmployeeRegistration;
