import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiPlus, FiSearch, FiEdit, FiTrash2, FiPackage, FiAlertTriangle 
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import inventoryService from '../services/inventoryService';
import { useDebounce } from '../hooks/useDebounce';
import { usePagination } from '../hooks/usePagination';
import { formatCurrency, formatNumber } from '../utils/formatters';

const InventoryManagement = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    fetchProducts();
  }, [debouncedSearch, categoryFilter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {
        search: debouncedSearch,
        category: categoryFilter !== 'all' ? categoryFilter : undefined,
      };
      const response = await inventoryService.getProducts(params);
      setProducts(response.data || []);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await inventoryService.deleteProduct(id);
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete product');
    }
  };

  const { paginatedData, currentPage, totalPages, nextPage, previousPage, hasNext, hasPrevious } = usePagination(products, 15);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Inventory Management</h1>
          <p className="page-subtitle">Manage products and stock levels</p>
        </div>
        <Link to="/inventory/alerts" className="btn btn-outline">
          <FiAlertTriangle /> Stock Alerts
        </Link>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="form-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="Lubricants">Lubricants</option>
          <option value="Filters">Filters</option>
          <option value="Brakes">Brakes</option>
          <option value="Batteries">Batteries</option>
        </select>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : paginatedData.length === 0 ? (
        <div className="empty-state">
          <FiPackage className="empty-icon" />
          <h3>No products found</h3>
          <p>Add new products to start managing your inventory.</p>
          <Link to="/inventory/new" className="btn btn-primary">
            <FiPlus /> Add Product
          </Link>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Min Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((product) => (
                  <motion.tr key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <td>
                      <div className="product-cell">
                        <FiPackage />
                        <span>{product.name}</span>
                      </div>
                    </td>
                    <td>{product.sku}</td>
                    <td>{product.category}</td>
                    <td>{formatCurrency(product.unitPrice)}</td>
                    <td>{formatNumber(product.currentStock)}</td>
                    <td>{formatNumber(product.minimumStock)}</td>
                    <td>
                      <span className={`badge badge-${product.currentStock <= product.minimumStock ? 'danger' : 'success'}`}>
                        {product.currentStock <= product.minimumStock ? 'Low Stock' : 'In Stock'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="action-btn edit"
                          title="Edit"
                          onClick={() => navigate(`/inventory/edit/${product.id}`)}
                        >
                          <FiEdit />
                        </button>
                        <button
                          className="action-btn delete"
                          onClick={() => handleDelete(product.id)}
                          title="Delete"
                        >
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
              <button className="pagination-btn" onClick={previousPage} disabled={!hasPrevious}>
                Previous
              </button>
              <div className="pagination-info">Page {currentPage} of {totalPages}</div>
              <button className="pagination-btn" onClick={nextPage} disabled={!hasNext}>
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default InventoryManagement;
