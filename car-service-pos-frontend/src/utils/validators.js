// Required field validation
export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return null;
};

// Email validation
export const validateEmail = (email) => {
  if (!email) return 'Email is required';
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return null;
};

// Phone validation
export const validatePhone = (phone) => {
  if (!phone) return 'Phone number is required';
  
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length < 10) {
    return 'Phone number must be at least 10 digits';
  }
  
  return null;
};

// Password validation
export const validatePassword = (password, options = {}) => {
  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireNumbers = true,
    requireSpecialChars = false,
  } = options;
  
  if (!password) return 'Password is required';
  
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters`;
  }
  
  if (requireUppercase && !/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  
  if (requireLowercase && !/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter';
  }
  
  if (requireNumbers && !/\d/.test(password)) {
    return 'Password must contain at least one number';
  }
  
  if (requireSpecialChars && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return 'Password must contain at least one special character';
  }
  
  return null;
};

// Confirm password validation
export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password';
  
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  
  return null;
};

// Number validation
export const validateNumber = (value, fieldName = 'This field', options = {}) => {
  const { min, max, allowDecimal = true } = options;
  
  if (!value && value !== 0) return `${fieldName} is required`;
  
  const num = Number(value);
  
  if (isNaN(num)) {
    return `${fieldName} must be a valid number`;
  }
  
  if (!allowDecimal && !Number.isInteger(num)) {
    return `${fieldName} must be a whole number`;
  }
  
  if (min !== undefined && num < min) {
    return `${fieldName} must be at least ${min}`;
  }
  
  if (max !== undefined && num > max) {
    return `${fieldName} must be at most ${max}`;
  }
  
  return null;
};

// Positive number validation
export const validatePositiveNumber = (value, fieldName = 'This field') => {
  const error = validateNumber(value, fieldName);
  if (error) return error;
  
  if (Number(value) <= 0) {
    return `${fieldName} must be greater than 0`;
  }
  
  return null;
};

// Date validation
export const validateDate = (date, fieldName = 'Date') => {
  if (!date) return `${fieldName} is required`;
  
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return `Please enter a valid ${fieldName.toLowerCase()}`;
  }
  
  return null;
};

// Future date validation
export const validateFutureDate = (date, fieldName = 'Date') => {
  const error = validateDate(date, fieldName);
  if (error) return error;
  
  const dateObj = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (dateObj < today) {
    return `${fieldName} must be in the future`;
  }
  
  return null;
};

// Past date validation
export const validatePastDate = (date, fieldName = 'Date') => {
  const error = validateDate(date, fieldName);
  if (error) return error;
  
  const dateObj = new Date(date);
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  
  if (dateObj > today) {
    return `${fieldName} must be in the past`;
  }
  
  return null;
};

// URL validation
export const validateURL = (url) => {
  if (!url) return 'URL is required';
  
  try {
    new URL(url);
    return null;
  } catch (error) {
    return 'Please enter a valid URL';
  }
};

// VIN validation (Vehicle Identification Number)
export const validateVIN = (vin) => {
  if (!vin) return null; // VIN is optional
  
  const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/;
  if (!vinRegex.test(vin)) {
    return 'VIN must be 17 characters (excluding I, O, Q)';
  }
  
  return null;
};

// Vehicle number validation
export const validateVehicleNumber = (number) => {
  if (!number) return 'Vehicle number is required';
  
  if (number.length < 3) {
    return 'Vehicle number must be at least 3 characters';
  }
  
  return null;
};

// Length validation
export const validateLength = (value, min, max, fieldName = 'This field') => {
  if (!value) return `${fieldName} is required`;
  
  const length = value.toString().length;
  
  if (min && length < min) {
    return `${fieldName} must be at least ${min} characters`;
  }
  
  if (max && length > max) {
    return `${fieldName} must be at most ${max} characters`;
  }
  
  return null;
};

// Min/Max validation
export const validateRange = (value, min, max, fieldName = 'Value') => {
  const num = Number(value);
  
  if (isNaN(num)) {
    return `${fieldName} must be a number`;
  }
  
  if (num < min || num > max) {
    return `${fieldName} must be between ${min} and ${max}`;
  }
  
  return null;
};

// Stock quantity validation
export const validateStock = (value) => {
  const error = validateNumber(value, 'Stock quantity', { min: 0, allowDecimal: false });
  return error;
};

// Price validation
export const validatePrice = (value, fieldName = 'Price') => {
  const error = validatePositiveNumber(value, fieldName);
  if (error) return error;
  
  // Check for reasonable decimal places (max 2)
  const decimalPlaces = (value.toString().split('.')[1] || '').length;
  if (decimalPlaces > 2) {
    return `${fieldName} can have at most 2 decimal places`;
  }
  
  return null;
};

// Percentage validation
export const validatePercentage = (value, fieldName = 'Percentage') => {
  return validateRange(value, 0, 100, fieldName);
};

// Form validation helper
export const validateForm = (values, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach((field) => {
    const rule = rules[field];
    const value = values[field];
    
    if (typeof rule === 'function') {
      const error = rule(value);
      if (error) errors[field] = error;
    } else if (Array.isArray(rule)) {
      for (const validator of rule) {
        const error = validator(value);
        if (error) {
          errors[field] = error;
          break;
        }
      }
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export default {
  validateRequired,
  validateEmail,
  validatePhone,
  validatePassword,
  validateConfirmPassword,
  validateNumber,
  validatePositiveNumber,
  validateDate,
  validateFutureDate,
  validatePastDate,
  validateURL,
  validateVIN,
  validateVehicleNumber,
  validateLength,
  validateRange,
  validateStock,
  validatePrice,
  validatePercentage,
  validateForm,
};