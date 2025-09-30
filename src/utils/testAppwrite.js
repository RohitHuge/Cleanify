// Test utility to verify Appwrite connection
import { client, authService } from '../lib/appwrite';

export const testAppwriteConnection = async () => {
  try {
    console.log('Testing Appwrite connection...');
    
    // Test if we can check login status
    const isLoggedIn = await authService.isLoggedIn();
    console.log('Login status check:', isLoggedIn);
    
    // Test if we can get current user (if logged in)
    if (isLoggedIn) {
      const user = await authService.getCurrentUser();
      console.log('Current user:', user);
    }
    
    console.log('Appwrite connection test completed successfully');
    return true;
  } catch (error) {
    console.error('Appwrite connection test failed:', error);
    return false;
  }
};

// Test function to verify environment variables
export const testEnvironmentVariables = () => {
  const requiredVars = [
    'VITE_APPWRITE_ENDPOINT',
    'VITE_APPWRITE_PROJECT_ID',
    'VITE_APPWRITE_DATABASE_ID'
  ];
  
  const missingVars = requiredVars.filter(varName => !import.meta.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('Missing environment variables:', missingVars);
    return false;
  }
  
  console.log('All required environment variables are set');
  return true;
};
