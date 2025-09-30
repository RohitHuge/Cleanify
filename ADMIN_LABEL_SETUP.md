# Admin Label Setup Guide for Cleanify

This guide explains how to set up admin labels in Appwrite to properly manage admin access for the Cleanify application.

## Overview

The Cleanify admin system now uses Appwrite's label system to determine admin access. Users with the "admin" label will have access to the admin dashboard, while users without this label will be treated as regular users.

## Setting Up Admin Labels in Appwrite Console

### Method 1: Add Label to Existing User

1. **Go to Appwrite Console**
   - Navigate to your project
   - Go to **Users** section

2. **Find the User**
   - Search for the user you want to make an admin
   - Click on the user to view their details

3. **Add Admin Label**
   - In the user details page, look for the **Labels** section
   - Click **Add Label**
   - Enter `admin` as the label value
   - Click **Save**

4. **Verify the Label**
   - The user should now have `admin` in their labels array
   - You can verify this by checking the user's JSON data

### Method 2: Create New Admin User

1. **Create User Account**
   - Go to **Users** section in Appwrite Console
   - Click **Create User**
   - Fill in the user details:
     - **Email**: `admin@cleanify.com` (or your preferred admin email)
     - **Password**: Choose a strong password
     - **Name**: `Admin User`

2. **Add Admin Label**
   - After creating the user, click on the user to view details
   - In the **Labels** section, click **Add Label**
   - Enter `admin` as the label value
   - Click **Save**

### Method 3: Using Appwrite SDK (Programmatic)

You can also add labels programmatically using the Appwrite SDK:

```javascript
import { Client, Users } from 'appwrite';

const client = new Client()
    .setEndpoint('YOUR_APPWRITE_ENDPOINT')
    .setProject('YOUR_PROJECT_ID');

const users = new Users(client);

// Add admin label to a user
try {
    await users.updateLabels('USER_ID', ['admin']);
    console.log('Admin label added successfully');
} catch (error) {
    console.error('Error adding admin label:', error);
}
```

## Verifying Admin Access

### Check User Labels in Appwrite Console

1. Go to **Users** section
2. Click on any user
3. Look for the **Labels** section
4. Verify that `admin` is listed in the labels array

### Test Admin Access in Application

1. **Login as Admin User**
   - Use the user account that has the "admin" label
   - Login through the application

2. **Check Admin Button**
   - On the home page, you should see an "Admin Dashboard" button
   - This button only appears for users with admin label

3. **Access Admin Dashboard**
   - Click the "Admin Dashboard" button
   - You should be able to access `/admin` route
   - Regular users without admin label will see "Access Denied"

## User Object Structure

When a user logs in, the user object will look like this:

```javascript
{
  $id: "user_id_here",
  name: "Admin User",
  email: "admin@cleanify.com",
  labels: ["admin"], // This array contains the user's labels
  // ... other user properties
}
```

## Admin Label Requirements

### Label Name
- **Exact Label**: `admin` (case-sensitive)
- **No Spaces**: The label should be exactly "admin"
- **No Special Characters**: Only alphanumeric characters

### Multiple Labels
Users can have multiple labels. For example:
```javascript
{
  labels: ["admin", "manager", "supervisor"]
}
```

The admin check will work as long as "admin" is present in the labels array.

## Troubleshooting

### Common Issues

1. **"Access Denied" for Admin User**
   - Check if the user has the "admin" label in Appwrite Console
   - Verify the label is exactly "admin" (case-sensitive)
   - Check browser console for any errors

2. **Admin Button Not Showing**
   - Ensure user is logged in
   - Check if user has "admin" label
   - Verify the admin checking logic is working

3. **Label Not Saving**
   - Make sure you have proper permissions in Appwrite Console
   - Check if the user exists and is active
   - Try refreshing the page after adding the label

### Debug Steps

1. **Check User Object**
   ```javascript
   // In browser console, after login
   console.log('User object:', user);
   console.log('User labels:', user?.labels);
   console.log('Is admin:', user?.labels?.includes('admin'));
   ```

2. **Check Admin Utility Function**
   ```javascript
   import { isUserAdmin } from './utils/adminUtils.js';
   console.log('Is user admin:', isUserAdmin(user));
   ```

3. **Verify Appwrite Console**
   - Go to Users section
   - Check the specific user's labels
   - Ensure "admin" label is present

## Security Considerations

### Label Management
- **Secure Access**: Only trusted administrators should have access to add/remove labels
- **Regular Audits**: Periodically review who has admin access
- **Principle of Least Privilege**: Only give admin access to users who need it

### Label Validation
- **Case Sensitivity**: Labels are case-sensitive
- **Exact Match**: The system looks for exact "admin" label
- **No Partial Matches**: "Admin", "ADMIN", or "admin_user" won't work

## Advanced Usage

### Custom Admin Levels
You can create different admin levels using different labels:

```javascript
// Check for different admin levels
const isSuperAdmin = hasUserLabel(user, 'super-admin');
const isManager = hasUserLabel(user, 'manager');
const isAdmin = hasUserLabel(user, 'admin');
```

### Multiple Admin Types
```javascript
// Check if user has any admin privileges
const hasAdminAccess = hasAnyLabel(user, ['admin', 'super-admin', 'manager']);
```

## Testing Admin Functionality

### Test Cases

1. **Admin User Test**
   - Create user with "admin" label
   - Login and verify admin access
   - Check admin dashboard functionality

2. **Regular User Test**
   - Create user without "admin" label
   - Login and verify no admin access
   - Confirm "Access Denied" message

3. **Label Removal Test**
   - Remove "admin" label from user
   - Login and verify admin access is revoked
   - Check that admin button disappears

## Support

If you encounter issues:

1. **Check Appwrite Console**: Verify labels are set correctly
2. **Browser Console**: Look for JavaScript errors
3. **User Object**: Verify the user object contains the labels array
4. **Network Tab**: Check if API calls are working properly

The admin label system provides a secure and flexible way to manage admin access in your Cleanify application!
