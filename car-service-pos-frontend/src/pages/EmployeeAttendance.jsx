import { useState, useEffect } from 'react';
import { FiCalendar, FiSave, FiCheck, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import employeeService from '../services/employeeService';
import './EmployeeAttendance.css';

const EmployeeAttendance = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployeesAndAttendance();
  }, [date]);

  const fetchEmployeesAndAttendance = async () => {
    setLoading(true);
    try {
      const [empRes, attRes] = await Promise.all([
        employeeService.getEmployees({ status: 'active' }),
        employeeService.getAttendanceByDate(date)
      ]);
      setEmployees(empRes.data || []);
      setAttendance(attRes.data || []);
    } catch (error) {
      console.error('Fetch error:', error);
      toast.error('Failed to load employees or attendance');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (employeeId, status) => {
    const existing = attendance.find(a => a.employeeId === employeeId);
    if (existing) {
      setAttendance(attendance.map(a =>
        a.employeeId === employeeId ? { ...a, status } : a
      ));
    } else {
      setAttendance([...attendance, {
        employeeId,
        date,
        status,
        clockIn: '09:00',
        clockOut: '17:00'
      }]);
    }
  };

  const handleTimeChange = (employeeId, field, value) => {
    setAttendance(attendance.map(a =>
      a.employeeId === employeeId ? { ...a, [field]: value } : a
    ));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      for (const record of attendance) {
        if (record.id) {
          await employeeService.updateAttendance(record.id, record);
        } else {
          await employeeService.recordAttendance(record);
        }
      }
      toast.success('Attendance saved successfully');
      fetchEmployeesAndAttendance();
    } catch (error) {
      console.error(error);
      toast.error('Failed to save attendance');
    } finally {
      setLoading(false);
    }
  };

  const getAttendanceRecord = (employeeId) => {
    return attendance.find(a => a.employeeId === employeeId) || {};
  };

  const calculateHours = (clockIn, clockOut) => {
    if (!clockIn || !clockOut) return 0;
    const inTime = new Date(`2000-01-01T${clockIn}`);
    const outTime = new Date(`2000-01-01T${clockOut}`);
    const diff = (outTime - inTime) / 3600000; // hours
    return diff > 0 ? diff.toFixed(1) : 0;
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Employee Attendance</h1>
          <p className="page-subtitle">Track daily attendance</p>
        </div>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          <FiSave /> Save Attendance
        </button>
      </div>

      <div className="card" style={{ marginBottom: 'var(--spacing-xl)' }}>
        <div className="form-group" style={{ maxWidth: '300px' }}>
          <label className="form-label">
            <FiCalendar /> Select Date
          </label>
          <input
            type="date"
            className="form-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading attendance...</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Clock In</th>
                <th>Clock Out</th>
                <th>Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => {
                const record = getAttendanceRecord(emp.id);
                const hours = calculateHours(record.clockIn, record.clockOut);

                return (
                  <tr key={emp.id}>
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {(emp.firstName?.[0] || '') + (emp.lastName?.[0] || '')}
                        </div>
                        <div>
                          <div className="customer-name">{emp.firstName} {emp.lastName}</div>
                          <div className="customer-id">{emp.position || 'N/A'}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <input
                        type="time"
                        className="form-input"
                        value={record.clockIn || '09:00'}
                        onChange={(e) => handleTimeChange(emp.id, 'clockIn', e.target.value)}
                        disabled={record.status !== 'present'}
                      />
                    </td>
                    <td>
                      <input
                        type="time"
                        className="form-input"
                        value={record.clockOut || '17:00'}
                        onChange={(e) => handleTimeChange(emp.id, 'clockOut', e.target.value)}
                        disabled={record.status !== 'present'}
                      />
                    </td>
                    <td>{hours} hrs</td>
                    <td>
                      <div className="status-buttons">
                        <button
                          className={`status-btn ${record.status === 'present' ? 'active success' : ''}`}
                          onClick={() => handleStatusChange(emp.id, 'present')}
                        >
                          <FiCheck /> Present
                        </button>
                        <button
                          className={`status-btn ${record.status === 'absent' ? 'active danger' : ''}`}
                          onClick={() => handleStatusChange(emp.id, 'absent')}
                        >
                          <FiX /> Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeeAttendance;
