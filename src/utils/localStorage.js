import { 
  INITIAL_NOTICES, 
  INITIAL_DEPARTMENTS, 
  INITIAL_CATEGORIES, 
  DEMO_USERS 
} from '../data/mockData';

const STORAGE_KEYS = {
  NOTICES: 'CAMPUS_NOTICE_NOTICES_V2',
  DEPARTMENTS: 'CAMPUS_NOTICE_DEPTS_V2',
  CATEGORIES: 'CAMPUS_NOTICE_CATS_V2',
  AUTH_USER: 'CAMPUS_NOTICE_AUTH_USER_V2',
  USER_PROFILES: 'CAMPUS_NOTICE_PROFILES_V2',
  THEME: 'CAMPUS_NOTICE_THEME_V2'
};

// Notices
export const getStoredNotices = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.NOTICES);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading notices from localStorage', e);
  }
  // Initialize with mock data
  localStorage.setItem(STORAGE_KEYS.NOTICES, JSON.stringify(INITIAL_NOTICES));
  return INITIAL_NOTICES;
};

export const saveStoredNotices = (notices) => {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTICES, JSON.stringify(notices));
  } catch (e) {
    console.error('Error saving notices to localStorage', e);
  }
};

// Departments
export const getStoredDepartments = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DEPARTMENTS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading departments from localStorage', e);
  }
  localStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(INITIAL_DEPARTMENTS));
  return INITIAL_DEPARTMENTS;
};

export const saveStoredDepartments = (depts) => {
  try {
    localStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(depts));
  } catch (e) {
    console.error('Error saving departments to localStorage', e);
  }
};

// Categories
export const getStoredCategories = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading categories from localStorage', e);
  }
  localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
  return INITIAL_CATEGORIES;
};

export const saveStoredCategories = (cats) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(cats));
  } catch (e) {
    console.error('Error saving categories to localStorage', e);
  }
};

// Auth User
export const getStoredAuthUser = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading auth state from localStorage', e);
  }
  return null;
};

export const setStoredAuthUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    }
  } catch (e) {
    console.error('Error updating auth state in localStorage', e);
  }
};

// User Profiles (Editable by role)
export const getStoredUserProfile = (role) => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILES);
    if (data) {
      const parsed = JSON.parse(data);
      if (parsed[role]) return parsed[role];
    }
  } catch (e) {
    console.error('Error reading user profile from localStorage', e);
  }
  return DEMO_USERS[role] || null;
};

export const saveStoredUserProfile = (role, updatedData) => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILES);
    const parsed = data ? JSON.parse(data) : { ...DEMO_USERS };
    parsed[role] = { ...parsed[role], ...updatedData };
    localStorage.setItem(STORAGE_KEYS.USER_PROFILES, JSON.stringify(parsed));
  } catch (e) {
    console.error('Error saving user profile to localStorage', e);
  }
};
