// Test utility to verify simplified Appwrite authentication
import { authService } from '../lib/appwrite';

export const testSimplifiedAuth = async () => {
  try {
    console.log('Testing simplified Appwrite authentication...');
    
    // Test if we can check login status
    const isLoggedIn = await authService.isLoggedIn();
    console.log('Login status check:', isLoggedIn);
    
    // Test if we can get current user (if logged in)
    if (isLoggedIn) {
      const user = await authService.getCurrentUser();
      console.log('Current user:', user);
      console.log('User name:', user.name);
      console.log('User email:', user.email);
    }
    
    console.log('Simplified authentication test completed successfully');
    return true;
  } catch (error) {
    console.error('Simplified authentication test failed:', error);
    return false;
  }
};

// Test function to verify environment variables (simplified)
export const testSimplifiedEnvironmentVariables = () => {
  const requiredVars = [
    'VITE_APPWRITE_ENDPOINT',
    'VITE_APPWRITE_PROJECT_ID'
  ];
  
  const missingVars = requiredVars.filter(varName => !import.meta.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('Missing environment variables:', missingVars);
    return false;
  }
  
  console.log('All required environment variables are set (simplified)');
  return true;
};
