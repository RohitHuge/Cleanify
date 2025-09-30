import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../lib/appwrite';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setLoading(true);
      const isLoggedIn = await authService.isLoggedIn();
      
      if (isLoggedIn) {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);
      
      // Login with Appwrite
      const session = await authService.login(email, password);
      
      // Get user data
      const currentUser = await authService.getCurrentUser();
      
      setUser(currentUser);
      
      return { success: true, user: currentUser };
    } catch (error) {
      const errorMessage = error.message || 'Login failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password, name) => {
    try {
      setError(null);
      setLoading(true);
      
      // Create account with Appwrite
      const newUser = await authService.createAccount(email, password, name);
      
      // Auto-login after signup
      const session = await authService.login(email, password);
      const currentUser = await authService.getCurrentUser();
      
      setUser(currentUser);
      
      return { success: true, user: currentUser };
    } catch (error) {
      const errorMessage = error.message || 'Signup failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setError(null);
      await authService.logout();
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
      // Still clear local state even if logout fails
      setUser(null);
    }
  };

  const updateProfile = async (name, email) => {
    try {
      setError(null);
      setLoading(true);
      
      // Update Appwrite account
      const updatedUser = await authService.updateProfile(name, email);
      
      setUser(updatedUser);
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Profile update failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    loading,
    error,
    clearError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
