export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  if (!phone) return true;
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

export const validateURL = (url: string): boolean => {
  if (!url) return true;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export type ValidationErrors = {
  [key: string]: string;
};

export const validateUserForm = (data: any): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!validateRequired(data.name)) {
    errors.name = 'Name is required';
  }

  if (!validateRequired(data.email)) {
    errors.email = 'Email is required';
  } else if (!validateEmail(data.email)) {
    errors.email = 'Invalid email format';
  }

  if (!validateRequired(data.role)) {
    errors.role = 'Role is required';
  }

  if (data.contact_number && !validatePhone(data.contact_number)) {
    errors.contact_number = 'Invalid phone number';
  }

  if (data.avatar_url && !validateURL(data.avatar_url)) {
    errors.avatar_url = 'Invalid URL format';
  }

  return errors;
};
