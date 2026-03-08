// src/pages/Reports.jsx
import { useState, useEffect } from 'react';
import { FiCalendar, FiDownload, FiDollarSign, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'react-toastify';
import reportService from '../services/reportService';
import { formatCurrency } from '../utils/formatters';

const Reports = () => {
  const [reportType, setReportType] = useState('daily');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [year, setYear] = useState(new Date().getFullYear());
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reportType, date, month, year]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      let response;
      switch (reportType) {
        case 'daily':
          response = await reportService.getDailySummary(date);
          break;
        case 'monthly':
          response = await reportService.getMonthlySummary(month);
          break;
        case 'yearly':
          response = await reportService.getYearlySummary(year);
          break;
        default:
          return;
      }
      setReportData(response.data || {});
    } catch (error) {
      toast.error('Failed to fetch report');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (format) => {
    try {
      const blob = await reportService.exportReport(reportType, { date, month, year, format });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report-${reportType}-${Date.now()}.${format}`;
      a.click();
      toast.success('Report exported successfully');
    } catch (error) {
      toast.error('Failed to export report');
      console.error(error);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">View business performance reports</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-outline" onClick={() => handleExport('pdf')}>
            <FiDownload /> Export PDF
          </button>
          <button className="btn btn-outline" onClick={() => handleExport('excel')}>
            <FiDownload /> Export Excel
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Report Type</label>
            <select className="form-select" value={reportType} onChange={(e) => setReportType(e.target.value)}>
              <option value="daily">Daily Report</option>
              <option value="monthly">Monthly Report</option>
              <option value="yearly">Yearly Report</option>
            </select>
          </div>

          {reportType === 'daily' && (
            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          )}

          {reportType === 'monthly' && (
            <div className="form-group">
              <label className="form-label">Month</label>
              <input type="month" className="form-input" value={month} onChange={(e) => setMonth(e.target.value)} />
            </div>
          )}

          {reportType === 'yearly' && (
            <div className="form-group">
              <label className="form-label">Year</label>
              <input type="number" className="form-input" value={year} onChange={(e) => setYear(parseInt(e.target.value))} />
            </div>
          )}

          <div className="form-group">
            <button className="btn btn-primary" onClick={fetchReport} disabled={loading}>
              {loading ? 'Generating...' : 'Generate Report'}
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Generating report...</p>
        </div>
      )}

      {reportData && !loading && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon primary">
                <FiDollarSign />
              </div>
              <div className="stat-content">
                <h3 className="stat-value">{formatCurrency(reportData.revenue || 0)}</h3>
                <p className="stat-title">Revenue</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon danger">
                <FiTrendingUp />
              </div>
              <div className="stat-content">
                <h3 className="stat-value">{formatCurrency(reportData.expenses || 0)}</h3>
                <p className="stat-title">Expenses</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon success">
                <FiTrendingUp />
              </div>
              <div className="stat-content">
                <h3 className="stat-value">{formatCurrency(reportData.profit || 0)}</h3>
                <p className="stat-title">Profit</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon info">
                <FiUsers />
              </div>
              <div className="stat-content">
                <h3 className="stat-value">{reportData.servicesCompleted || 0}</h3>
                <p className="stat-title">Services</p>
              </div>
            </div>
          </div>

          {reportData.topServices && reportData.topServices.length > 0 && (
            <div className="card">
              <h3 className="card-title">Top Services</h3>
              <div style={{ height: 300, marginTop: 16 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={reportData.topServices}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="name" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155' }} />
                    <Bar dataKey="revenue" fill="#E63946" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Reports;
