
import { useState, useEffect } from 'react';
import { FiSave, FiBriefcase, FiDollarSign, FiPackage, FiDatabase } from 'react-icons/fi';
import { toast } from 'react-toastify';
import settingsService from '../services/settingsService';
import { useSettingsStore } from '../store/settingsStore';


const Settings = () => {
  const { businessSettings, billingSettings, updateBusinessSettings, updateBillingSettings } = useSettingsStore();
  const [activeTab, setActiveTab] = useState('business');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    business: businessSettings,
    billing: billingSettings,
  });

  const handleChange = (section, field, value) => {
    setFormData({
      ...formData,
      [section]: {
        ...formData[section],
        [field]: value
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await settingsService.updateSettings(formData);
      updateBusinessSettings(formData.business);
      updateBillingSettings(formData.billing);
      toast.success('Settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleBackup = async () => {
    try {
      const blob = await settingsService.backupDatabase();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `backup-${Date.now()}.sql`;
      a.click();
      toast.success('Database backed up successfully');
    } catch (error) {
      toast.error('Failed to backup database');
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Configure system settings</p>
        </div>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          <FiSave /> {loading ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <div className="tabs">
        <button className={`tab ${activeTab === 'business' ? 'active' : ''}`} onClick={() => setActiveTab('business')}>
          <FiBriefcase /> Business
        </button>
        <button className={`tab ${activeTab === 'billing' ? 'active' : ''}`} onClick={() => setActiveTab('billing')}>
          <FiDollarSign /> Billing
        </button>
        <button className={`tab ${activeTab === 'backup' ? 'active' : ''}`} onClick={() => setActiveTab('backup')}>
          <FiDatabase /> Backup
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {activeTab === 'business' && (
          <div className="card">
            <h3 className="card-title">Business Information</h3>
            <div className="form-grid">
              <div className="form-group full-width">
                <label className="form-label">Business Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.business.name}
                  onChange={(e) => handleChange('business', 'name', e.target.value)}
                />
              </div>
              <div className="form-group full-width">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.business.address}
                  onChange={(e) => handleChange('business', 'address', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-input"
                  value={formData.business.phone}
                  onChange={(e) => handleChange('business', 'phone', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={formData.business.email}
                  onChange={(e) => handleChange('business', 'email', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Tax ID</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.business.taxId}
                  onChange={(e) => handleChange('business', 'taxId', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Currency</label>
                <select
                  className="form-select"
                  value={formData.business.currency}
                  onChange={(e) => handleChange('business', 'currency', e.target.value)}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="card">
            <h3 className="card-title">Billing Settings</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Invoice Prefix</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.billing.invoicePrefix}
                  onChange={(e) => handleChange('billing', 'invoicePrefix', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Starting Invoice Number</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.billing.startingNumber}
                  onChange={(e) => handleChange('billing', 'startingNumber', parseInt(e.target.value))}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Tax Rate (%)</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-input"
                  value={formData.billing.taxRate}
                  onChange={(e) => handleChange('billing', 'taxRate', parseFloat(e.target.value))}
                />
              </div>
              <div className="form-group full-width">
                <label className="form-label">Payment Terms</label>
                <textarea
                  className="form-textarea"
                  rows="3"
                  value={formData.billing.terms}
                  onChange={(e) => handleChange('billing', 'terms', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'backup' && (
          <div className="card">
            <h3 className="card-title">Database Backup</h3>
            <p style={{ marginBottom: 'var(--spacing-xl)', color: 'var(--text-secondary)' }}>
              Create a backup of your database. This will download an SQL file containing all your data.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleBackup}>
              <FiDatabase /> Create Backup
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default Settings;