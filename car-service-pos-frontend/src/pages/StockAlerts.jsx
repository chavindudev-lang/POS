import { useState, useEffect } from 'react';
import { FiAlertTriangle, FiPackage, FiRefreshCw } from 'react-icons/fi';
import { toast } from 'react-toastify';
import inventoryService from '../services/inventoryService';
import { formatNumber } from '../utils/formatters';


const StockAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      setLoading(true);
      const response = await inventoryService.getStockAlerts();
      setAlerts(response.data || []);
    } catch (error) {
      toast.error('Failed to load stock alerts');
    } finally {
      setLoading(false);
    }
  };

  const getAlertLevel = (currentStock, minimumStock) => {
    if (currentStock === 0) return 'critical';
    if (currentStock <= minimumStock * 0.5) return 'critical';
    if (currentStock <= minimumStock) return 'warning';
    return 'normal';
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Stock Alerts</h1>
          <p className="page-subtitle">Monitor low stock items</p>
        </div>
        <button className="btn btn-outline" onClick={fetchAlerts}>
          <FiRefreshCw /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading alerts...</p>
        </div>
      ) : alerts.length === 0 ? (
        <div className="empty-state">
          <FiPackage className="empty-icon" />
          <h3>No Stock Alerts</h3>
          <p>All products are adequately stocked</p>
        </div>
      ) : (
        <div className="alerts-grid">
          {alerts.map((alert) => (
            <div key={alert.productId} className={`alert-card ${getAlertLevel(alert.currentStock, alert.minimumStock)}`}>
              <div className="alert-header">
                <FiAlertTriangle />
                <span className={`alert-level ${getAlertLevel(alert.currentStock, alert.minimumStock)}`}>
                  {alert.currentStock === 0 ? 'OUT OF STOCK' : 'LOW STOCK'}
                </span>
              </div>
              <h3>{alert.name}</h3>
              <div className="alert-stats">
                <div>
                  <span>Current Stock:</span>
                  <strong>{formatNumber(alert.currentStock)}</strong>
                </div>
                <div>
                  <span>Minimum Stock:</span>
                  <strong>{formatNumber(alert.minimumStock)}</strong>
                </div>
                <div>
                  <span>Suggested Order:</span>
                  <strong className="text-primary">{formatNumber(alert.suggestedOrder)}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StockAlerts;
