import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FiDollarSign, FiTrendingUp, FiUsers, FiPackage, 
  FiTruck, FiActivity, FiAlertCircle, FiCheckCircle 
} from 'react-icons/fi';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('daily');
  
  // Sample data - replace with API calls
  const stats = [
    {
      title: 'Today\'s Revenue',
      value: '$4,280',
      change: '+12.5%',
      icon: FiDollarSign,
      color: 'primary',
      trend: 'up'
    },
    {
      title: 'Active Services',
      value: '12',
      change: '3 pending',
      icon: FiActivity,
      color: 'accent',
      trend: 'up'
    },
    {
      title: 'Total Customers',
      value: '847',
      change: '+23 this month',
      icon: FiUsers,
      color: 'info',
      trend: 'up'
    },
    {
      title: 'Low Stock Items',
      value: '8',
      change: 'Needs attention',
      icon: FiAlertCircle,
      color: 'warning',
      trend: 'down'
    }
  ];

  const revenueData = [
    { name: 'Mon', revenue: 2400, expenses: 1800 },
    { name: 'Tue', revenue: 3200, expenses: 2100 },
    { name: 'Wed', revenue: 2800, expenses: 1900 },
    { name: 'Thu', revenue: 4100, expenses: 2400 },
    { name: 'Fri', revenue: 3900, expenses: 2200 },
    { name: 'Sat', revenue: 4800, expenses: 2600 },
    { name: 'Sun', revenue: 3500, expenses: 2000 }
  ];

  const serviceData = [
    { name: 'Oil Change', value: 35 },
    { name: 'Brake Service', value: 25 },
    { name: 'Tire Rotation', value: 20 },
    { name: 'Engine Repair', value: 15 },
    { name: 'Others', value: 5 }
  ];

  const COLORS = ['#E63946', '#F4A261', '#2A9D8F', '#457B9D', '#1D3557'];

  const recentServices = [
    { id: 1, vehicle: 'ABC-1234', customer: 'John Doe', service: 'Oil Change', status: 'In Progress', time: '10:30 AM' },
    { id: 2, vehicle: 'XYZ-5678', customer: 'Jane Smith', service: 'Brake Service', status: 'Completed', time: '09:15 AM' },
    { id: 3, vehicle: 'DEF-9012', customer: 'Mike Johnson', service: 'Engine Repair', status: 'Pending', time: '11:45 AM' },
    { id: 4, vehicle: 'GHI-3456', customer: 'Sarah Williams', service: 'Tire Rotation', status: 'In Progress', time: '12:20 PM' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="time-range-selector">
          <button 
            className={`range-btn ${timeRange === 'daily' ? 'active' : ''}`}
            onClick={() => setTimeRange('daily')}
          >
            Daily
          </button>
          <button 
            className={`range-btn ${timeRange === 'monthly' ? 'active' : ''}`}
            onClick={() => setTimeRange('monthly')}
          >
            Monthly
          </button>
          <button 
            className={`range-btn ${timeRange === 'yearly' ? 'active' : ''}`}
            onClick={() => setTimeRange('yearly')}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`stat-icon ${stat.color}`}>
              <stat.icon />
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-title">{stat.title}</p>
              <span className={`stat-change ${stat.trend}`}>{stat.change}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        <motion.div 
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="chart-header">
            <h3>Revenue vs Expenses</h3>
            <span className="chart-subtitle">Last 7 days</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip 
                  contentStyle={{ 
                    background: '#1E293B', 
                    border: '1px solid #334155',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#E63946" 
                  strokeWidth={3}
                  dot={{ fill: '#E63946', r: 5 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#F4A261" 
                  strokeWidth={3}
                  dot={{ fill: '#F4A261', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="chart-header">
            <h3>Service Distribution</h3>
            <span className="chart-subtitle">This month</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Recent Services */}
      <motion.div 
        className="recent-services"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="section-header">
          <h3>Recent Services</h3>
          <button className="btn btn-outline">View All</button>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Customer</th>
                <th>Service</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentServices.map((service) => (
                <tr key={service.id}>
                  <td>
                    <div className="vehicle-cell">
                      <FiTruck />
                      <span>{service.vehicle}</span>
                    </div>
                  </td>
                  <td>{service.customer}</td>
                  <td>{service.service}</td>
                  <td>{service.time}</td>
                  <td>
                    <span className={`badge badge-${
                      service.status === 'Completed' ? 'success' :
                      service.status === 'In Progress' ? 'info' :
                      'warning'
                    }`}>
                      {service.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;