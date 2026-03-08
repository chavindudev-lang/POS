import { useState, useEffect } from 'react';
import { FiCalendar, FiDollarSign, FiDownload } from 'react-icons/fi';
import { toast } from 'react-toastify';
import employeeService from '../services/employeeService';
import { formatCurrency, formatDate } from '../utils/formatters';


const SalaryProcess = () => {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSalaries();
  }, [month]);

  const fetchSalaries = async () => {
    try {
      setLoading(true);
      const employees = await employeeService.getEmployees({ status: 'active' });
      const salaryPromises = employees.data.map(emp =>
        employeeService.calculateSalary(emp.id, { month })
      );
      const results = await Promise.all(salaryPromises);
      setSalaries(results.map(r => r.data));
    } catch (error) {
      toast.error('Failed to calculate salaries');
    } finally {
      setLoading(false);
    }
  };

  const handleProcess = async () => {
    if (!window.confirm(`Process salaries for ${month}?`)) return;
    try {
      for (const salary of salaries) {
        await employeeService.processSalary(salary);
      }
      toast.success('Salaries processed successfully');
      fetchSalaries();
    } catch (error) {
      toast.error('Failed to process salaries');
    }
  };

  const totalAmount = salaries.reduce((sum, s) => sum + s.netSalary, 0);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Salary Process</h1>
          <p className="page-subtitle">Calculate and process monthly salaries</p>
        </div>
        <button className="btn btn-primary" onClick={handleProcess}>
          <FiDollarSign /> Process Salaries
        </button>
      </div>

      <div className="card" style={{ marginBottom: 'var(--spacing-xl)' }}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label"><FiCalendar /> Select Month</label>
            <input
              type="month"
              className="form-input"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Total Amount</label>
            <div className="total-amount">{formatCurrency(totalAmount)}</div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Calculating salaries...</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Days Worked</th>
                <th>Base Pay</th>
                <th>Overtime</th>
                <th>Deductions</th>
                <th>Net Salary</th>
              </tr>
            </thead>
            <tbody>
              {salaries.map((salary) => (
                <tr key={salary.employeeId}>
                  <td>{salary.employeeName}</td>
                  <td>{salary.daysWorked} / {salary.workingDays}</td>
                  <td>{formatCurrency(salary.baseSalary)}</td>
                  <td>{formatCurrency(salary.overtimePay)}</td>
                  <td>{formatCurrency(salary.deductions + salary.tax)}</td>
                  <td><strong>{formatCurrency(salary.netSalary)}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SalaryProcess;