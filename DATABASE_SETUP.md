# Cleanify Database Setup Guide

This guide will help you set up the Appwrite database for the Cleanify service request system.

## Prerequisites

1. **Appwrite Account**: You need an active Appwrite account
2. **Project Created**: Your Appwrite project should be created
3. **Environment Variables**: Ensure your `.env` file has the correct Appwrite credentials

## Environment Variables

Make sure your `.env` file contains:

```env
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id_here
```

## Database Setup Steps

### 1. Create Database

1. Go to your Appwrite Console
2. Navigate to **Databases** section
3. Click **Create Database**
4. Use these settings:
   - **Database ID**: `cleanify_services`
   - **Name**: `Cleanify Services`
   - **Description**: `Database for storing service requests and related data`

### 2. Create Collection

1. Inside the `cleanify_services` database, click **Create Collection**
2. Use these settings:
   - **Collection ID**: `service_requests`
   - **Name**: `Service Requests`
   - **Description**: `Collection for storing all types of service requests`

### 3. Set Collection Permissions

Set the following permissions for the collection:
- **Read**: `any` (Anyone can read)
- **Create**: `any` (Anyone can create)
- **Update**: `any` (Anyone can update)
- **Delete**: `any` (Anyone can delete)

### 4. Add Attributes

Add the following attributes to the `service_requests` collection:

#### Core Fields
| Attribute | Type | Size | Required | Description |
|-----------|------|------|----------|-------------|
| `userId` | string | 255 | Yes | User who made the request |
| `userName` | string | 255 | Yes | User's name for quick reference |
| `userEmail` | string | 255 | Yes | User's email |
| `serviceType` | string | 50 | Yes | Type of service (drainage-cleaning, sewer-blockage, regular-maintenance) |
| `status` | string | 20 | Yes | Request status (pending, confirmed, in-progress, completed, cancelled) |
| `priority` | string | 20 | Yes | Priority level (low, medium, high, emergency) |

#### Location and Contact
| Attribute | Type | Size | Required | Description |
|-----------|------|------|----------|-------------|
| `location` | string | 500 | Yes | Service address |
| `contactPhone` | string | 20 | No | Optional contact phone |

#### Scheduling
| Attribute | Type | Size | Required | Description |
|-----------|------|------|----------|-------------|
| `preferredDate` | string | 50 | No | Preferred service date |
| `preferredTime` | string | 20 | No | Preferred service time |
| `scheduledDate` | string | 50 | No | Actual scheduled date |
| `scheduledTime` | string | 20 | No | Actual scheduled time |

#### Service Data
| Attribute | Type | Size | Required | Description |
|-----------|------|------|----------|-------------|
| `serviceData` | string | 2000 | No | JSON string with service-specific data |

#### Additional Information
| Attribute | Type | Size | Required | Description |
|-----------|------|------|----------|-------------|
| `description` | string | 2000 | Yes | Main description/complaint |
| `notes` | string | 1000 | No | Additional notes |
| `images` | string | 2000 | No | JSON array of image URLs/file IDs |

#### Tracking
| Attribute | Type | Size | Required | Description |
|-----------|------|------|----------|-------------|
| `assignedTechnician` | string | 255 | No | Technician assigned to the job |
| `estimatedCost` | double | - | No | Estimated cost |
| `actualCost` | double | - | No | Final cost |
| `completionNotes` | string | 1000 | No | Notes from technician |

#### Timestamps
| Attribute | Type | Size | Required | Description |
|-----------|------|------|----------|-------------|
| `createdAt` | string | 50 | Yes | Request creation time |
| `updatedAt` | string | 50 | Yes | Last update time |
| `completedAt` | string | 50 | No | Completion time |

### 5. Add Indexes

Add the following indexes for better performance:

#### Key Indexes
| Index Name | Type | Attributes |
|------------|------|------------|
| `userId_index` | key | userId |
| `serviceType_index` | key | serviceType |
| `status_index` | key | status |
| `priority_index` | key | priority |
| `createdAt_index` | key | createdAt |

#### Full-text Search Index
| Index Name | Type | Attributes |
|------------|------|------------|
| `search_index` | fulltext | description, location, userName |

## Testing the Setup

After completing the setup, you can test the database integration:

1. **Import the test utility**:
   ```javascript
   import { runAllTests } from './src/utils/testDatabaseIntegration.js';
   ```

2. **Run the tests**:
   ```javascript
   const result = await runAllTests();
   console.log(result);
   ```

3. **Check the console** for test results and any errors.

## Service Types Supported

The database schema supports three main service types:

### 1. Drainage Cleaning (`drainage-cleaning`)
- **Service Data Fields**:
  - `urgency`: low, medium, high
  - `issueType`: blockage, slow-drain, backup, etc.
  - `previousAttempts`: What they've tried before
  - `affectedAreas`: Array of affected areas

### 2. Sewer Blockage (`sewer-blockage`)
- **Service Data Fields**:
  - `urgency`: Usually high for sewer issues
  - `blockageType`: grease, roots, debris, etc.
  - `severity`: minor, moderate, severe
  - `affectedFixtures`: Array of affected fixtures
  - `emergencyContact`: Emergency contact info

### 3. Regular Maintenance (`regular-maintenance`)
- **Service Data Fields**:
  - `frequency`: weekly, monthly, quarterly, etc.
  - `maintenanceType`: cleaning, inspection, repair
  - `previousService`: Last service date
  - `specialRequirements`: Any special needs

## Usage Examples

### Creating a Service Request
```javascript
import { databaseService } from './src/lib/database.js';

const requestData = {
  userId: 'user123',
  userName: 'John Doe',
  userEmail: 'john@example.com',
  serviceType: 'drainage-cleaning',
  location: '123 Main St, City',
  description: 'Kitchen sink is draining slowly',
  serviceData: {
    urgency: 'medium',
    issueType: 'blockage',
    previousAttempts: 'Tried plunger',
    affectedAreas: ['kitchen sink']
  },
  priority: 'medium'
};

const result = await databaseService.createServiceRequest(requestData);
```

### Retrieving User Requests
```javascript
const userRequests = await databaseService.getUserServiceRequests('user123');
```

### Updating Request Status
```javascript
await databaseService.updateServiceRequest('requestId', {
  status: 'confirmed',
  assignedTechnician: 'Jane Smith'
});
```

## Troubleshooting

### Common Issues

1. **Permission Denied**: Check that collection permissions are set to `any`
2. **Attribute Not Found**: Ensure all required attributes are created
3. **Connection Failed**: Verify environment variables are correct
4. **Index Errors**: Make sure all indexes are created properly

### Debug Mode

Enable debug logging by adding this to your console:
```javascript
import { printSetupInstructions } from './src/utils/databaseSetup.js';
printSetupInstructions();
```

This will print detailed setup instructions to help verify your configuration.

## Support

If you encounter any issues:

1. Check the Appwrite Console for error messages
2. Verify all attributes and indexes are created correctly
3. Test the database connection using the test utilities
4. Check the browser console for detailed error messages

The database schema is designed to be flexible and scalable, supporting all current service types while allowing for future expansion.
