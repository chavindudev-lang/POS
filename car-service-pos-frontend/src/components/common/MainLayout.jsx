import { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome, FiUsers, FiPackage, FiUserCheck,
  FiTruck, FiActivity, FiBarChart2, FiSettings, FiMenu,
  FiX, FiLogOut, FiDollarSign, FiBell, FiUser,
  FiChevronDown, FiKey, FiHelpCircle
} from 'react-icons/fi';

import './MainLayout.css';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/dashboard',     icon: FiHome,       label: 'Dashboard' },
    { path: '/customers',     icon: FiUsers,      label: 'Customers' },
    { path: '/billing',       icon: FiDollarSign, label: 'Billing' },
    { path: '/inventory',     icon: FiPackage,    label: 'Inventory' },
    { path: '/employees',     icon: FiUserCheck,  label: 'Employees' },
    { path: '/vehicles',      icon: FiTruck,      label: 'Vehicles' },
    { path: '/live-services', icon: FiActivity,   label: 'Live Services' },
    { path: '/reports',       icon: FiBarChart2,  label: 'Reports' },
    { path: '/settings',      icon: FiSettings,   label: 'Settings' },
  ];

  const notifications = [
    { id: 1, title: 'Low Stock Alert',   msg: 'Engine oil below minimum level', time: '5m ago',  type: 'warning' },
    { id: 2, title: 'Service Completed', msg: 'ABC-1234 oil change done',        time: '22m ago', type: 'success' },
    { id: 3, title: 'New Customer',      msg: 'John Doe registered',             time: '1h ago',  type: 'info'    },
  ];

  const notifColor = { warning: '#F4A261', success: '#2A9D8F', info: '#457B9D' };

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => navigate('/login');

  const dropdownStyle = {
    position: 'absolute', top: 'calc(100% + 10px)', right: 0,
    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)',
    zIndex: 2000, overflow: 'hidden',
  };

  const dropdownMotion = {
    initial: { opacity: 0, y: 8, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit:    { opacity: 0, y: 8, scale: 0.95 },
    transition: { duration: 0.15 },
  };

  return (
    <div className="main-layout">

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            className="sidebar"
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.2 }}
          >
            <div className="sidebar-header">
              <h2>AutoCare POS</h2>
            </div>

            <nav className="sidebar-nav">
              {menuItems.map((item, i) => (
                <Link
                  key={i}
                  to={item.path}
                  className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
                >
                  <span className="menu-icon"><item.icon /></span>
                  <span className="menu-label">{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="sidebar-footer">
              <button className="logout-btn" onClick={handleLogout}>
                <FiLogOut /> Logout
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`main-content ${!sidebarOpen ? 'expanded' : ''}`}>
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <FiX /> : <FiMenu />}
          </button>

          <div className="topbar-right">

            {/* ── Notifications Bell ── */}
            <div ref={notifRef} style={{ position: 'relative' }}>
              <button
                className="icon-btn"
                onClick={() => { setNotifOpen(o => !o); setProfileOpen(false); }}
              >
                <FiBell />
                <span className="notification-badge">3</span>
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div {...dropdownMotion} style={{ ...dropdownStyle, width: 320 }}>
                    <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>Notifications</span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>Mark all read</span>
                    </div>

                    {notifications.map(n => (
                      <div
                        key={n.id}
                        style={{ padding: '0.9rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: '0.75rem', cursor: 'pointer', transition: 'background 0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-tertiary)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: notifColor[n.type], marginTop: 6, flexShrink: 0 }} />
                        <div>
                          <p style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.88rem' }}>{n.title}</p>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: 2 }}>{n.msg}</p>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: 4, fontFamily: 'var(--font-mono)' }}>{n.time}</p>
                        </div>
                      </div>
                    ))}

                    <div style={{ padding: '0.75rem', textAlign: 'center' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>View all notifications</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ── User Profile ── */}
            <div ref={profileRef} style={{ position: 'relative' }}>
              <div
                className="user-profile"
                onClick={() => { setProfileOpen(o => !o); setNotifOpen(false); }}
                style={{ cursor: 'pointer', userSelect: 'none' }}
              >
                <div className="user-avatar">A</div>
                <div className="user-info">
                  <span className="user-name">Admin</span>
                  <span className="user-role">Manager</span>
                </div>
                <FiChevronDown style={{
                  color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: 4,
                  transition: 'transform 0.2s',
                  transform: profileOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                }} />
              </div>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div {...dropdownMotion} style={{ ...dropdownStyle, width: 220 }}>

                    {/* User info header */}
                    <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1rem', flexShrink: 0 }}>A</div>
                      <div>
                        <p style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.9rem' }}>Admin</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.76rem' }}>admin@autocare.com</p>
                      </div>
                    </div>

                    {/* Menu items */}
                    {[
                      { icon: FiUser,       label: 'My Profile',      action: () => navigate('/settings') },
                      { icon: FiKey,        label: 'Change Password',  action: () => navigate('/settings') },
                      { icon: FiSettings,   label: 'Settings',         action: () => navigate('/settings') },
                      { icon: FiHelpCircle, label: 'Help',             action: () => {} },
                    ].map(({ icon: Icon, label, action }) => (
                      <button
                        key={label}
                        onClick={() => { action(); setProfileOpen(false); }}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.72rem 1.25rem', background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-tertiary)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                      >
                        <Icon style={{ fontSize: '1rem', color: 'var(--text-muted)', flexShrink: 0 }} />
                        {label}
                      </button>
                    ))}

                    {/* Logout */}
                    <div style={{ borderTop: '1px solid var(--border)', padding: '0.5rem' }}>
                      <button
                        onClick={handleLogout}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 0.75rem', background: 'transparent', border: 'none', color: 'var(--danger)', fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer', borderRadius: 'var(--radius-md)', transition: 'background 0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(230,57,70,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <FiLogOut /> Sign Out
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

export default MainLayout;