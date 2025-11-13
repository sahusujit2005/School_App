// Mock authentication service
// In a real application, this would make API calls to your backend

class AuthService {
  // Login user
  async login(email, password, role) {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock validation
        if (email && password && role) {
          // Mock successful login response
          const user = {
            id: 1,
            email: email,
            role: role,
            name: role === 'admin' ? 'Admin User' : role === 'teacher' ? 'Teacher User' : 'Student User',
            token: 'mock-jwt-token'
          };
          // Store user in localStorage
          localStorage.setItem('user', JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  }

  // Register user
  async register(userData) {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock validation
        if (userData.name && userData.email && userData.password) {
          // Mock successful registration response
          const user = {
            id: Date.now(),
            ...userData,
            role: 'student', // Default role for registration
            token: 'mock-jwt-token'
          };
          resolve(user);
        } else {
          reject(new Error('Invalid registration data'));
        }
      }, 1000);
    });
  }

  // Logout user
  logout() {
    localStorage.removeItem('user');
  }

  // Get current user
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    console.log('getCurrentUser called, userStr:', userStr);
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    const currentUser = this.getCurrentUser();
    console.log('isAuthenticated called, currentUser:', currentUser);
    const result = !!currentUser;
    console.log('isAuthenticated result:', result);
    return result;
  }

  // Get user role
  getUserRole() {
    const user = this.getCurrentUser();
    console.log('getUserRole called, user:', user);
    return user ? user.role : null;
  }
}

export default new AuthService();