import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layout
import MainLayout from './components/common/MainLayout';

// Pages
import Dashboard from './pages/Dashboard';
import CustomerList from './pages/CustomerList';
import CustomerRegistration from './pages/CustomerRegistration';
import BillingSystem from './pages/BillingSystem';
import InventoryManagement from './pages/InventoryManagement';
import StockAlerts from './pages/StockAlerts';
import EmployeeList from './pages/EmployeeList';
import EmployeeRegistration from './pages/EmployeeRegistration';
import EmployeeAttendance from './pages/EmployeeAttendance';
import SalaryProcess from './pages/SalaryProcess';
import VehicleList from './pages/VehicleList';
import VehicleRegistration from './pages/VehicleRegistration';
import LiveServiceBoard from './pages/LiveServiceBoard';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />

          {/* Customer */}
          <Route path="customers" element={<CustomerList />} />
          <Route path="customers/new" element={<CustomerRegistration />} />
          <Route path="customers/edit/:id" element={<CustomerRegistration />} />

          {/* Billing */}
          <Route path="billing" element={<BillingSystem />} />

          {/* Inventory */}
          <Route path="inventory" element={<InventoryManagement />} />
          <Route path="inventory/alerts" element={<StockAlerts />} />

          {/* Employees */}
          <Route path="employees" element={<EmployeeList />} />
          <Route path="employees/new" element={<EmployeeRegistration />} />
          <Route path="employees/edit/:id" element={<EmployeeRegistration />} />
          <Route path="employees/attendance" element={<EmployeeAttendance />} />
          <Route path="employees/salary" element={<SalaryProcess />} />

          {/* Vehicles */}
          <Route path="vehicles" element={<VehicleList />} />
          <Route path="vehicles/new" element={<VehicleRegistration />} />
          <Route path="vehicles/edit/:id" element={<VehicleRegistration />} />

          {/* Live Service */}
          <Route path="live-services" element={<LiveServiceBoard />} />

          {/* Reports */}
          <Route path="reports" element={<Reports />} />

          {/* Settings */}
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Router>
  );
}

export default App;
