// API base URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// App info
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'AutoCare POS';
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// Date formats
export const DATE_FORMAT = 'MMM dd, yyyy';
export const TIME_FORMAT = 'hh:mm a';
export const DATETIME_FORMAT = 'MMM dd, yyyy hh:mm a';
export const DATE_INPUT_FORMAT = 'yyyy-MM-dd';

// Currency
export const DEFAULT_CURRENCY = 'USD';
export const CURRENCY_SYMBOL = '$';

// Invoice
export const DEFAULT_INVOICE_PREFIX = 'INV';
export const DEFAULT_TAX_RATE = 10;

// Stock
export const DEFAULT_LOW_STOCK_THRESHOLD = 20;
export const STOCK_ALERT_LEVELS = {
  CRITICAL: 10,
  LOW: 20,
  MEDIUM: 50,
  HIGH: 100,
};

// Service status
export const SERVICE_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  QUALITY_CHECK: 'quality-check',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const SERVICE_STATUS_LABELS = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  'quality-check': 'Quality Check',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const SERVICE_STATUS_COLORS = {
  pending: 'warning',
  'in-progress': 'info',
  'quality-check': 'primary',
  completed: 'success',
  cancelled: 'danger',
};

// Invoice status
export const INVOICE_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  PAID: 'paid',
  PARTIALLY_PAID: 'partially-paid',
  OVERDUE: 'overdue',
  CANCELLED: 'cancelled',
};

export const INVOICE_STATUS_LABELS = {
  draft: 'Draft',
  pending: 'Pending',
  paid: 'Paid',
  'partially-paid': 'Partially Paid',
  overdue: 'Overdue',
  cancelled: 'Cancelled',
};

export const INVOICE_STATUS_COLORS = {
  draft: 'warning',
  pending: 'info',
  paid: 'success',
  'partially-paid': 'primary',
  overdue: 'danger',
  cancelled: 'danger',
};

// Payment methods
export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash' },
  { value: 'credit-card', label: 'Credit Card' },
  { value: 'debit-card', label: 'Debit Card' },
  { value: 'bank-transfer', label: 'Bank Transfer' },
  { value: 'check', label: 'Check' },
  { value: 'mobile-payment', label: 'Mobile Payment' },
];

// Employee status
export const EMPLOYEE_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  ON_LEAVE: 'on-leave',
  TERMINATED: 'terminated',
};

export const EMPLOYEE_STATUS_LABELS = {
  active: 'Active',
  inactive: 'Inactive',
  'on-leave': 'On Leave',
  terminated: 'Terminated',
};

// Employment types
export const EMPLOYMENT_TYPES = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'temporary', label: 'Temporary' },
];

// Attendance status
export const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
  HALF_DAY: 'half-day',
  LEAVE: 'leave',
  HOLIDAY: 'holiday',
};

export const ATTENDANCE_STATUS_LABELS = {
  present: 'Present',
  absent: 'Absent',
  'half-day': 'Half Day',
  leave: 'Leave',
  holiday: 'Holiday',
};

// User roles
export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  CASHIER: 'cashier',
  TECHNICIAN: 'technician',
  RECEPTIONIST: 'receptionist',
};

export const USER_ROLE_LABELS = {
  admin: 'Administrator',
  manager: 'Manager',
  cashier: 'Cashier',
  technician: 'Technician',
  receptionist: 'Receptionist',
};

// Service priorities
export const SERVICE_PRIORITIES = [
  { value: 'low', label: 'Low', color: 'info' },
  { value: 'medium', label: 'Medium', color: 'warning' },
  { value: 'high', label: 'High', color: 'danger' },
  { value: 'urgent', label: 'Urgent', color: 'danger' },
];

// Vehicle fuel types
export const FUEL_TYPES = [
  { value: 'petrol', label: 'Petrol' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'electric', label: 'Electric' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'cng', label: 'CNG' },
  { value: 'lpg', label: 'LPG' },
];

// Transmission types
export const TRANSMISSION_TYPES = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' },
  { value: 'cvt', label: 'CVT' },
  { value: 'semi-automatic', label: 'Semi-Automatic' },
];

// Product categories (default)
export const DEFAULT_PRODUCT_CATEGORIES = [
  'Lubricants',
  'Filters',
  'Brakes',
  'Batteries',
  'Tires',
  'Spark Plugs',
  'Belts',
  'Wipers',
  'Coolants',
  'Others',
];

// Service categories (default)
export const DEFAULT_SERVICE_CATEGORIES = [
  'Maintenance',
  'Repair',
  'Inspection',
  'Diagnostics',
  'Cleaning',
  'Installation',
  'Replacement',
];

// Measurement units
export const MEASUREMENT_UNITS = [
  { value: 'piece', label: 'Piece' },
  { value: 'liter', label: 'Liter' },
  { value: 'kg', label: 'Kilogram' },
  { value: 'meter', label: 'Meter' },
  { value: 'gallon', label: 'Gallon' },
  { value: 'quart', label: 'Quart' },
  { value: 'set', label: 'Set' },
  { value: 'pair', label: 'Pair' },
  { value: 'box', label: 'Box' },
];

// Report types
export const REPORT_TYPES = {
  DAILY: 'daily',
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
  CUSTOM: 'custom',
};

// Export formats
export const EXPORT_FORMATS = [
  { value: 'pdf', label: 'PDF' },
  { value: 'excel', label: 'Excel' },
  { value: 'csv', label: 'CSV' },
];

// Chart colors
export const CHART_COLORS = [
  '#E63946',
  '#F4A261',
  '#2A9D8F',
  '#457B9D',
  '#1D3557',
  '#E76F51',
  '#F1FAEE',
  '#A8DADC',
];

// Notification types
export const NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
};

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
  SETTINGS: 'settings',
};

// Validation rules
export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 8,
  PHONE_MIN_LENGTH: 10,
  VIN_LENGTH: 17,
  VEHICLE_NUMBER_MIN_LENGTH: 3,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
};

// Time ranges
export const TIME_RANGES = [
  { value: 'today', label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: 'this-week', label: 'This Week' },
  { value: 'last-week', label: 'Last Week' },
  { value: 'this-month', label: 'This Month' },
  { value: 'last-month', label: 'Last Month' },
  { value: 'this-year', label: 'This Year' },
  { value: 'custom', label: 'Custom Range' },
];

export default {
  API_BASE_URL,
  APP_NAME,
  APP_VERSION,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  DATE_FORMAT,
  TIME_FORMAT,
  DATETIME_FORMAT,
  SERVICE_STATUS,
  SERVICE_STATUS_LABELS,
  INVOICE_STATUS,
  PAYMENT_METHODS,
  EMPLOYEE_STATUS,
  USER_ROLES,
  FUEL_TYPES,
  TRANSMISSION_TYPES,
  CHART_COLORS,
};