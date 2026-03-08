import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiPlus, FiSearch, FiEdit, FiTrash2, FiEye, 
  FiPhone, FiMail, FiTruck, FiFilter 
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import customerService from '../services/customerService';
import { useDebounce } from '../hooks/useDebounce';
import { usePagination } from '../hooks/usePagination';
import { formatPhoneNumber, formatDate } from '../utils/formatters';
import './CustomerList.css';

const CustomerList = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    fetchCustomers();
  }, [debouncedSearch, statusFilter]);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const params = {
        search: debouncedSearch,
        status: statusFilter !== 'all' ? statusFilter : undefined,
      };
      const response = await customerService.getCustomers(params);
      setCustomers(response.data || []);
    } catch (error) {
      toast.error('Failed to load customers');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return;
    try {
      await customerService.deleteCustomer(id);
      toast.success('Customer deleted successfully');
      fetchCustomers();
    } catch {
      toast.error('Failed to delete customer');
    }
  };

  const handleView = (id) => navigate(`/customers/${id}`);
  const handleEdit = (id) => navigate(`/customers/edit/${id}`);

  const {
    currentPage,
    totalPages,
    paginatedData,
    nextPage,
    previousPage,
    hasNext,
    hasPrevious,
  } = usePagination(customers, 10);

  return (
    <div className="customer-list fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">Manage your customer database</p>
        </div>
        <Link to="/customers/new" className="btn btn-primary">
          <FiPlus /> Add Customer
        </Link>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search customers by name, phone, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <FiFilter />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading customers...</p>
        </div>
      ) : customers.length === 0 ? (
        <div className="empty-state">
          <FiTruck className="empty-icon" />
          <h3>No customers found</h3>
          <p>Get started by adding your first customer</p>
          <Link to="/customers/new" className="btn btn-primary">
            <FiPlus /> Add Customer
          </Link>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Vehicles</th>
                  <th>Total Services</th>
                  <th>Last Visit</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((customer) => (
                  <motion.tr
                    key={customer.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {(customer.firstName?.[0] || '') + (customer.lastName?.[0] || '')}
                        </div>
                        <div>
                          <div className="customer-name">
                            {customer.firstName || ''} {customer.lastName || ''}
                          </div>
                          <div className="customer-id">#{customer.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="contact-info">
                        <div>
                          <FiPhone className="icon-sm" />
                          {customer.phone ? formatPhoneNumber(customer.phone) : 'N/A'}
                        </div>
                        {customer.email && (
                          <div>
                            <FiMail className="icon-sm" />
                            {customer.email}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>{customer.vehicleCount || 0}</td>
                    <td>{customer.totalServices || 0}</td>
                    <td>{customer.lastVisit ? formatDate(customer.lastVisit) : 'Never'}</td>
                    <td>
                      <span className={`badge badge-${customer.status === 'active' ? 'success' : 'danger'}`}>
                        {customer.status || 'inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="action-btn view" onClick={() => handleView(customer.id)}>
                          <FiEye />
                        </button>
                        <button className="action-btn edit" onClick={() => handleEdit(customer.id)}>
                          <FiEdit />
                        </button>
                        <button className="action-btn delete" onClick={() => handleDelete(customer.id)}>
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button onClick={previousPage} disabled={!hasPrevious}>Previous</button>
              <span>Page {currentPage} of {totalPages}</span>
              <button onClick={nextPage} disabled={!hasNext}>Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CustomerList;
