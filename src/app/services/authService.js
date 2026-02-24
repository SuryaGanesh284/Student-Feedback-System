const STORAGE_KEY = 'studentFeedback_currentUser';

export const authService = {
  login: (email, password) => {
    // Mock authentication - in a real app, this would call an API

    if (email === 'admin@klu.in' && password === 'admin123') {
      const user = {
        id: 'admin1',
        name: 'Admin User',
        email: 'admin@klu.in',
        role: 'admin',
        department: 'Administration'
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      return user;

    } else if (email === 'chetan@klu.in' && password === 'student123') {
      const user = {
        id: 'S001',
        name: 'Chetan',
        email: 'chetan@klu.in',
        role: 'student',
        studentId: 'S001',
        department: 'Computer Science'
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      return user;

    } else if (email === 'surya@klu.in' && password === 'student123') {
      const user = {
        id: 'S002',
        name: 'Surya',
        email: 'surya@klu.in',
        role: 'student',
        studentId: 'S002',
        department: 'Computer Science'
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      return user;

    } else if (email === 'satish@klu.in' && password === 'student123') {
      const user = {
        id: 'S003',
        name: 'Satish',
        email: 'satish@klu.in',
        role: 'student',
        studentId: 'S003',
        department: 'Computer Science'
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      return user;
    }

    return null;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem(STORAGE_KEY);
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  isAuthenticated: () => {
    return authService.getCurrentUser() !== null;
  }
};