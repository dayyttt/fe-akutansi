// Validation utilities
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const isValidTaxNumber = (taxNumber: string): boolean => {
  // Indonesian NPWP format: XX.XXX.XXX.X-XXX.XXX
  const npwpRegex = /^\d{2}\.\d{3}\.\d{3}\.\d{1}-\d{3}\.\d{3}$/;
  return npwpRegex.test(taxNumber);
};

// Accounting validation
export const isBalanced = (debit: number, credit: number, tolerance: number = 0.01): boolean => {
  return Math.abs(debit - credit) < tolerance;
};

export const isPositive = (value: number): boolean => {
  return value > 0;
};

export const isNonNegative = (value: number): boolean => {
  return value >= 0;
};

export const isInRange = (value: number, min: number, max: number): boolean => {
  return value >= min && value <= max;
};

// Form validation
export const validateRequired = (value: any): string | null => {
  if (value === null || value === undefined || value === '') {
    return 'Field ini wajib diisi';
  }
  return null;
};

export const validateEmail = (email: string): string | null => {
  if (!email) return 'Email wajib diisi';
  if (!isValidEmail(email)) return 'Format email tidak valid';
  return null;
};

export const validatePhone = (phone: string): string | null => {
  if (!phone) return null; // Optional field
  if (!isValidPhone(phone)) return 'Format nomor telepon tidak valid';
  return null;
};

export const validateMinLength = (value: string, minLength: number): string | null => {
  if (value.length < minLength) {
    return `Minimal ${minLength} karakter`;
  }
  return null;
};

export const validateMaxLength = (value: string, maxLength: number): string | null => {
  if (value.length > maxLength) {
    return `Maksimal ${maxLength} karakter`;
  }
  return null;
};

export const validatePasswordMatch = (password: string, confirmPassword: string): string | null => {
  if (password !== confirmPassword) {
    return 'Password tidak cocok';
  }
  return null;
};
