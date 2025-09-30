# Appwrite Setup Guide for Cleanify

## Prerequisites

1. **Appwrite Account**: Sign up at [appwrite.io](https://appwrite.io)
2. **Appwrite Project**: Create a new project in your Appwrite console

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Appwrite Configuration
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id_here
```

## Authentication Setup

### 1. Enable Authentication
- Go to "Auth" in your Appwrite console
- Enable "Email/Password" authentication
- Configure any additional settings as needed

### 2. Configure Auth Settings
- Set up email verification if desired
- Configure password requirements
- Set up any additional security settings

**Note**: This application uses only Appwrite's built-in authentication system. No additional database setup is required for user management.

## Testing the Setup

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Test Authentication**:
   - Navigate to `/auth`
   - Try creating a new account
   - Test login functionality
   - Verify user data is stored in the database

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure your domain is added to the Appwrite project settings
2. **Permission Denied**: Check that the collection permissions are set correctly
3. **Environment Variables**: Ensure all required environment variables are set
4. **Database Connection**: Verify the database and collection IDs are correct

### Debug Mode

To enable debug mode, add this to your `.env` file:
```env
VITE_APPWRITE_DEBUG=true
```

## Security Notes

- Never commit your `.env` file to version control
- Use strong passwords for your Appwrite project
- Regularly update your Appwrite SDK
- Monitor your Appwrite console for any security alerts

## Additional Features

The current implementation includes:
- ✅ User registration and login
- ✅ User profile management
- ✅ Session management
- ✅ Error handling
- ✅ Loading states
- ✅ Form validation

## Next Steps

Consider implementing:
- Email verification
- Password reset functionality
- User profile editing
- Service request storage in database
- Admin dashboard for managing requests
