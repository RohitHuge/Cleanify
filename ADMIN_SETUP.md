# Cleanify Admin Dashboard Setup Guide

This guide will help you set up the admin dashboard for the Cleanify service request system.

## Prerequisites

1. **Appwrite Database**: The main database must be set up first (see DATABASE_SETUP.md)
2. **Admin Account**: You need to create an admin user account in Appwrite Console

## Admin Account Setup

### Method 1: Create Admin User in Appwrite Console

1. **Go to Appwrite Console**
   - Navigate to your project
   - Go to **Users** section

2. **Create New User**
   - Click **Create User**
   - Use these details:
     - **Email**: `admin@cleanify.com` (or any email with 'admin' in it)
     - **Password**: Choose a strong password
     - **Name**: `Admin User`

3. **Alternative Admin Identification**
   - You can also use any email containing 'admin'
   - Or modify the admin check logic in the code

### Method 2: Modify Admin Check Logic

If you want to use a different admin identification method, modify these files:

1. **AdminRoute.jsx** (line 8-11):
```javascript
const isAdmin = user?.email?.includes('admin') || 
                user?.name?.includes('Admin') || 
                user?.$id === 'admin-user-id' ||
                user?.email === 'admin@cleanify.com';
```

2. **AdminDashboard.jsx** (line 18-21):
```javascript
const isAdmin = user?.email?.includes('admin') || 
                user?.name?.includes('Admin') || 
                user?.$id === 'admin-user-id';
```

3. **HomePage.jsx** (line 41-44):
```javascript
const isAdmin = user?.email?.includes('admin') || 
                user?.name?.includes('Admin') || 
                user?.$id === 'admin-user-id' ||
                user?.email === 'admin@cleanify.com';
```

## Admin Dashboard Features

### 1. Overview Dashboard
- **Statistics Cards**: Total requests, pending, in-progress, completed
- **Service Type Distribution**: Breakdown by service type
- **Status Distribution**: Visual representation of request statuses
- **Recent Requests**: Latest 5 service requests
- **Quick Actions**: Common admin tasks

### 2. Service Requests Management
- **Data Table**: Complete list of all service requests
- **Filtering**: Filter by status, service type, search terms
- **Sorting**: Sort by any column (date, status, priority, etc.)
- **Actions**: View details, edit, delete requests
- **Real-time Updates**: Refresh data to see latest changes

### 3. Request Details Modal
- **Complete Information**: Customer details, service info, scheduling
- **Service-Specific Data**: Parsed JSON data for each service type
- **Images**: Display uploaded images
- **Timeline**: Creation, update, and completion timestamps
- **Cost Information**: Estimated and actual costs

### 4. Request Edit Modal
- **Status Management**: Change request status (pending, confirmed, in-progress, completed, cancelled)
- **Priority Updates**: Adjust priority levels (low, medium, high, emergency)
- **Technician Assignment**: Assign technicians to requests
- **Scheduling**: Set scheduled dates and times
- **Cost Tracking**: Update estimated and actual costs
- **Completion Notes**: Add notes when completing requests

### 5. Analytics Dashboard
- **Key Metrics**: Last 30 days, last 7 days, average response time, completion rate
- **Service Distribution**: Visual breakdown of service types
- **Status Distribution**: Request status analytics
- **Daily Requests Chart**: 7-day request trend
- **Top Locations**: Most requested service areas
- **Priority Distribution**: Priority level analytics

### 6. Admin Settings
- **Database Settings**: Auto-refresh, refresh interval, records per page
- **Notification Settings**: Email notifications, new request alerts
- **Display Settings**: Default view, show/hide completed requests
- **Security Settings**: Admin approval requirements, bulk actions, audit logging

## Admin Dashboard Access

### URL
- **Admin Dashboard**: `http://localhost:5173/admin`

### Navigation
- **From Home Page**: Admin users will see an "Admin Dashboard" button in the header
- **Direct URL**: Navigate directly to `/admin`
- **Access Control**: Only admin users can access the dashboard

## Admin User Permissions

### What Admins Can Do
1. **View All Requests**: See all service requests from all users
2. **Edit Requests**: Update status, assign technicians, modify details
3. **Delete Requests**: Remove requests from the system
4. **View Analytics**: Access detailed analytics and reports
5. **Manage Settings**: Configure admin dashboard settings
6. **Bulk Operations**: Perform actions on multiple requests (if enabled)

### What Admins Cannot Do
1. **Create Service Requests**: Admins cannot submit new service requests
2. **Access User Accounts**: Cannot modify user account details
3. **Database Configuration**: Cannot modify database schema (done in Appwrite Console)

## Testing the Admin Dashboard

### 1. Create Test Data
1. Submit some service requests using the regular user interface
2. Use different service types and statuses
3. Add various priorities and locations

### 2. Test Admin Features
1. **Login as Admin**: Use admin credentials to access the dashboard
2. **View Requests**: Check that all requests are visible
3. **Edit Requests**: Try updating status, assigning technicians
4. **Filter/Sort**: Test the filtering and sorting functionality
5. **Analytics**: Verify analytics data is accurate

### 3. Test Access Control
1. **Regular User**: Login with non-admin account, verify no admin access
2. **Admin User**: Login with admin account, verify full access
3. **Direct URL**: Try accessing `/admin` without being logged in

## Troubleshooting

### Common Issues

1. **"Access Denied" Message**
   - Check if user email contains 'admin' or matches admin criteria
   - Verify user is logged in
   - Check admin identification logic

2. **"Database Connection Failed"**
   - Verify Appwrite database is set up correctly
   - Check environment variables
   - Ensure database and collection exist

3. **No Data Showing**
   - Check if there are service requests in the database
   - Verify database permissions are set correctly
   - Check browser console for errors

4. **Admin Button Not Showing**
   - Verify user meets admin criteria
   - Check admin identification logic in HomePage.jsx
   - Ensure user is logged in

### Debug Steps

1. **Check Console Logs**: Look for error messages in browser console
2. **Verify Database**: Use Appwrite Console to check data
3. **Test Admin Logic**: Add console.log to admin check functions
4. **Check Network**: Verify API calls are working

## Security Considerations

### Admin Account Security
1. **Strong Passwords**: Use strong, unique passwords for admin accounts
2. **Email Verification**: Verify admin email addresses
3. **Regular Updates**: Change admin passwords regularly
4. **Limited Access**: Only give admin access to trusted users

### Data Protection
1. **Audit Logging**: Enable audit logging in settings
2. **Access Control**: Regularly review who has admin access
3. **Data Backup**: Regular backups of service request data
4. **Secure Connection**: Use HTTPS in production

## Production Deployment

### Environment Variables
Ensure these are set in production:
```env
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
```

### Admin Account Setup
1. Create admin account in production Appwrite Console
2. Use production email domain
3. Set up proper admin identification logic
4. Test admin access thoroughly

### Monitoring
1. Monitor admin dashboard usage
2. Set up alerts for failed admin logins
3. Track admin actions and changes
4. Regular security audits

## Support

If you encounter issues:

1. Check the browser console for error messages
2. Verify all setup steps were completed
3. Test with different admin account configurations
4. Check Appwrite Console for database issues
5. Review the main DATABASE_SETUP.md for database configuration

The admin dashboard provides comprehensive management capabilities for your Cleanify service request system, allowing you to efficiently manage all aspects of your business operations.
