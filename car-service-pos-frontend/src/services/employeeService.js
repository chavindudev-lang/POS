
import api from './api';

const employeeService = {
  // Get all employees
  getEmployees: async (params = {}) => {
    const response = await api.get('/employees', { params });
    return response.data;
  },

  // Get single employee by ID
  getEmployeeById: async (id) => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  },

  // Create new employee
  createEmployee: async (employeeData) => {
    const response = await api.post('/employees', employeeData);
    return response.data;
  },

  // Update employee
  updateEmployee: async (id, employeeData) => {
    const response = await api.put(`/employees/${id}`, employeeData);
    return response.data;
  },

  // Delete employee
  deleteEmployee: async (id) => {
    const response = await api.delete(`/employees/${id}`);
    return response.data;
  },

  // Get employee attendance
  getAttendance: async (employeeId, params = {}) => {
    const response = await api.get(`/employees/${employeeId}/attendance`, { params });
    return response.data;
  },

  // Record attendance
  recordAttendance: async (attendanceData) => {
    const response = await api.post('/employees/attendance', attendanceData);
    return response.data;
  },

  // Update attendance
  updateAttendance: async (id, attendanceData) => {
    const response = await api.put(`/employees/attendance/${id}`, attendanceData);
    return response.data;
  },

  // Get all attendance for a date
  getAttendanceByDate: async (date) => {
    const response = await api.get('/employees/attendance', {
      params: { date }
    });
    return response.data;
  },

  // Calculate salary
  calculateSalary: async (employeeId, params) => {
    const response = await api.get(`/employees/${employeeId}/salary`, { params });
    return response.data;
  },

  // Process salary
  processSalary: async (salaryData) => {
    const response = await api.post('/employees/salary/process', salaryData);
    return response.data;
  },

  // Get salary history
  getSalaryHistory: async (employeeId, params = {}) => {
    const response = await api.get(`/employees/${employeeId}/salary-history`, { params });
    return response.data;
  },

  // Get positions/roles
  getPositions: async () => {
    const response = await api.get('/employees/positions');
    return response.data;
  },

  // Get departments
  getDepartments: async () => {
    const response = await api.get('/employees/departments');
    return response.data;
  },

  // Get employee statistics
  getEmployeeStats: async (id) => {
    const response = await api.get(`/employees/${id}/stats`);
    return response.data;
  },
};

export default employeeService;
