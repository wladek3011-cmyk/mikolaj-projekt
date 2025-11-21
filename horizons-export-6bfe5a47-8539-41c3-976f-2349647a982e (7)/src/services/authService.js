const SESSION_KEY = 'santa_admin_session';

export const authService = {
  login: (username, password) => {
    // Simple hardcoded check for demonstration
    // In a real app, this would validate against a backend
    if (username === 'admin' && password === 'admin') {
      localStorage.setItem(SESSION_KEY, 'true');
      return true;
    }
    return false;
  },
  
  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },
  
  isAuthenticated: () => {
    return localStorage.getItem(SESSION_KEY) === 'true';
  }
};