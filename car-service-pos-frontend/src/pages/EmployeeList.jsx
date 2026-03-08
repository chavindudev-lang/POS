import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch, FiEdit, FiTrash2, FiUserCheck } from 'react-icons/fi';
import { toast } from 'react-toastify';
import employeeService from '../services/employeeService';
import { useDebounce } from '../hooks/useDebounce';
import { formatPhoneNumber, formatDate } from '../utils/formatters';
import './EmployeeList.css';

const EmployeeList = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    fetchEmployees();
  }, [debouncedSearch]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await employeeService.getEmployees({ search: debouncedSearch });
      setEmployees(response.data || []);
    } catch (error) {
      console.error('Fetch employees error:', error);
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await employeeService.deleteEmployee(id);
      toast.success('Employee deleted successfully');
      fetchEmployees();
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete employee');
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Employees</h1>
          <p className="page-subtitle">Manage your team members</p>
        </div>
        <Link to="/employees/new" className="btn btn-primary">
          <FiPlus /> Add Employee
        </Link>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading employees...</p>
        </div>
      ) : employees.length === 0 ? (
        <div className="empty-state">
          <FiUserCheck className="empty-icon" />
          <h3>No employees found</h3>
          <p>Click below to add your first team member</p>
          <Link to="/employees/new" className="btn btn-primary">
            <FiPlus /> Add Employee
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Position</th>
                <th>Contact</th>
                <th>Join Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <motion.tr key={employee.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <td>
                    <div className="customer-info">
                      <div className="customer-avatar">
                        {(employee.firstName?.[0] || '') + (employee.lastName?.[0] || '')}
                      </div>
                      <div>
                        <div className="customer-name">{employee.firstName || 'N/A'} {employee.lastName || ''}</div>
                        <div className="customer-id">#{employee.employeeId || 'N/A'}</div>
                      </div>
                    </div>
                  </td>
                  <td>{employee.position || 'N/A'}</td>
                  <td>{employee.phone ? formatPhoneNumber(employee.phone) : 'N/A'}</td>
                  <td>{employee.joinDate ? formatDate(employee.joinDate) : 'N/A'}</td>
                  <td>
                    <span className={`badge badge-${employee.status === 'active' ? 'success' : 'danger'}`}>
                      {employee.status || 'inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn edit"
                        onClick={() => navigate(`/employees/edit/${employee.id}`)}
                        title="Edit"
                      >
                        <FiEdit />
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(employee.id)}
                        title="Delete"
                      >
                        <FiTrash2 />
                      </button>
                      <button
                        className="action-btn view-attendance"
                        onClick={() => navigate(`/employees/attendance/${employee.id}`)}
                        title="Attendance"
                      >
                        <FiUserCheck />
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

export default EmployeeList;
