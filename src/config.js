export const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID 
export const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT

// Debug: Log environment variables (remove in production)
console.log('Environment Variables:', {
  PROJECT_ID,
  ENDPOINT
});

// Validate required environment variables
if (!PROJECT_ID) {
  console.error('Missing VITE_APPWRITE_PROJECT_ID environment variable');
}
if (!ENDPOINT) {
  console.error('Missing VITE_APPWRITE_ENDPOINT environment variable');
} 