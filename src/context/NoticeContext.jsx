import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  getStoredNotices, 
  saveStoredNotices,
  getStoredDepartments,
  saveStoredDepartments,
  getStoredCategories,
  saveStoredCategories 
} from '../utils/localStorage';

const NoticeContext = createContext();

export function NoticeProvider({ children }) {
  const [notices, setNotices] = useState(() => getStoredNotices());
  const [departments, setDepartments] = useState(() => getStoredDepartments());
  const [categories, setCategories] = useState(() => getStoredCategories());

  // Sync state to localStorage
  useEffect(() => {
    saveStoredNotices(notices);
  }, [notices]);

  useEffect(() => {
    saveStoredDepartments(departments);
  }, [departments]);

  useEffect(() => {
    saveStoredCategories(categories);
  }, [categories]);

  // Notice CRUD
  const addNotice = (noticeData) => {
    const newNotice = {
      ...noticeData,
      id: `notif-${Date.now()}`,
      publishDate: noticeData.publishDate || new Date().toISOString().split('T')[0],
      status: noticeData.status || 'Published',
    };
    setNotices(prev => [newNotice, ...prev]);
    return newNotice;
  };

  const updateNotice = (id, updatedFields) => {
    setNotices(prev => prev.map(n => n.id === id ? { ...n, ...updatedFields } : n));
  };

  const deleteNotice = (id) => {
    setNotices(prev => prev.filter(n => n.id !== id));
  };

  // Department CRUD
  const addDepartment = (deptData) => {
    const newDept = {
      ...deptData,
      id: `dept-${Date.now()}`,
      totalStudents: deptData.totalStudents || 120
    };
    setDepartments(prev => [...prev, newDept]);
    return newDept;
  };

  const updateDepartment = (id, updatedFields) => {
    setDepartments(prev => prev.map(d => d.id === id ? { ...d, ...updatedFields } : d));
  };

  const deleteDepartment = (id) => {
    setDepartments(prev => prev.filter(d => d.id !== id));
  };

  // Category CRUD
  const addCategory = (catData) => {
    const newCat = {
      ...catData,
      id: `cat-${Date.now()}`,
      slug: catData.name.toLowerCase().replace(/\s+/g, '-'),
      color: catData.color || '#2563eb'
    };
    setCategories(prev => [...prev, newCat]);
    return newCat;
  };

  const updateCategory = (id, updatedFields) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updatedFields } : c));
  };

  const deleteCategory = (id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  return (
    <NoticeContext.Provider value={{
      notices,
      departments,
      categories,
      addNotice,
      updateNotice,
      deleteNotice,
      addDepartment,
      updateDepartment,
      deleteDepartment,
      addCategory,
      updateCategory,
      deleteCategory
    }}>
      {children}
    </NoticeContext.Provider>
  );
}

export const useNotices = () => useContext(NoticeContext);
