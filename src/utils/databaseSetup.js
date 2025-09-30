// Database setup utility for Appwrite
import { databases, DATABASE_ID, COLLECTION_ID, SERVICE_REQUEST_SCHEMA } from '../lib/database.js';

// Database setup instructions and validation
export const databaseSetup = {
    // Instructions for setting up the database in Appwrite Console
    getSetupInstructions() {
        return {
            database: {
                id: DATABASE_ID,
                name: 'Cleanify Services',
                description: 'Database for storing service requests and related data'
            },
            collection: {
                id: COLLECTION_ID,
                name: 'Service Requests',
                description: 'Collection for storing all types of service requests',
                permissions: [
                    'read("any")',  // Anyone can read (for public access)
                    'create("any")', // Anyone can create (for form submissions)
                    'update("any")', // Anyone can update (for status updates)
                    'delete("any")'  // Anyone can delete (for request cancellation)
                ]
            },
            attributes: [
                // Core fields
                { key: 'userId', type: 'string', size: 255, required: true },
                { key: 'userName', type: 'string', size: 255, required: true },
                { key: 'userEmail', type: 'string', size: 255, required: true },
                { key: 'serviceType', type: 'string', size: 50, required: true },
                { key: 'status', type: 'string', size: 20, required: true },
                { key: 'priority', type: 'string', size: 20, required: true },
                
                // Location and contact
                { key: 'location', type: 'string', size: 500, required: true },
                { key: 'contactPhone', type: 'string', size: 20, required: false },
                
                // Scheduling
                { key: 'preferredDate', type: 'string', size: 50, required: false },
                { key: 'preferredTime', type: 'string', size: 20, required: false },
                { key: 'scheduledDate', type: 'string', size: 50, required: false },
                { key: 'scheduledTime', type: 'string', size: 20, required: false },
                
                // Service-specific data
                { key: 'serviceData', type: 'string', size: 2000, required: false },
                
                // Additional info
                { key: 'description', type: 'string', size: 2000, required: true },
                { key: 'notes', type: 'string', size: 1000, required: false },
                { key: 'images', type: 'string', size: 2000, required: false },
                
                // Tracking
                { key: 'assignedTechnician', type: 'string', size: 255, required: false },
                { key: 'estimatedCost', type: 'double', required: false },
                { key: 'actualCost', type: 'double', required: false },
                { key: 'completionNotes', type: 'string', size: 1000, required: false },
                
                // Timestamps
                { key: 'createdAt', type: 'string', size: 50, required: true },
                { key: 'updatedAt', type: 'string', size: 50, required: true },
                { key: 'completedAt', type: 'string', size: 50, required: false }
            ],
            indexes: [
                { key: 'userId_index', type: 'key', attributes: ['userId'] },
                { key: 'serviceType_index', type: 'key', attributes: ['serviceType'] },
                { key: 'status_index', type: 'key', attributes: ['status'] },
                { key: 'priority_index', type: 'key', attributes: ['priority'] },
                { key: 'createdAt_index', type: 'key', attributes: ['createdAt'] },
                { key: 'search_index', type: 'fulltext', attributes: ['description', 'location', 'userName'] }
            ]
        };
    },

    // Validate database connection
    async validateConnection() {
        try {
            // Try to list documents to test connection
            await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [], 1);
            return { success: true, message: 'Database connection successful' };
        } catch (error) {
            return { 
                success: false, 
                message: 'Database connection failed', 
                error: error.message 
            };
        }
    },

    // Check if database and collection exist
    async checkDatabaseExists() {
        try {
            await databases.get(DATABASE_ID);
            return { exists: true, message: 'Database exists' };
        } catch (error) {
            return { exists: false, message: 'Database does not exist', error: error.message };
        }
    },

    // Check if collection exists
    async checkCollectionExists() {
        try {
            await databases.getCollection(DATABASE_ID, COLLECTION_ID);
            return { exists: true, message: 'Collection exists' };
        } catch (error) {
            return { exists: false, message: 'Collection does not exist', error: error.message };
        }
    },

    // Get setup status
    async getSetupStatus() {
        const dbStatus = await this.checkDatabaseExists();
        const collectionStatus = await this.checkCollectionExists();
        const connectionStatus = await this.validateConnection();

        return {
            database: dbStatus,
            collection: collectionStatus,
            connection: connectionStatus,
            isFullySetup: dbStatus.exists && collectionStatus.exists && connectionStatus.success
        };
    }
};

// Helper function to format setup instructions for console output
export const printSetupInstructions = () => {
    const instructions = databaseSetup.getSetupInstructions();
    
    console.log('\n=== CLEANIFY DATABASE SETUP INSTRUCTIONS ===\n');
    
    console.log('1. Create Database:');
    console.log(`   - ID: ${instructions.database.id}`);
    console.log(`   - Name: ${instructions.database.name}`);
    console.log(`   - Description: ${instructions.database.description}\n`);
    
    console.log('2. Create Collection:');
    console.log(`   - ID: ${instructions.collection.id}`);
    console.log(`   - Name: ${instructions.collection.name}`);
    console.log(`   - Description: ${instructions.collection.description}`);
    console.log('   - Permissions:', instructions.collection.permissions.join(', '));
    console.log('');
    
    console.log('3. Add Attributes:');
    instructions.attributes.forEach((attr, index) => {
        console.log(`   ${index + 1}. ${attr.key} (${attr.type}${attr.size ? `, ${attr.size}` : ''}${attr.required ? ', required' : ''})`);
    });
    console.log('');
    
    console.log('4. Add Indexes:');
    instructions.indexes.forEach((index, indexNum) => {
        console.log(`   ${indexNum + 1}. ${index.key} (${index.type}): ${index.attributes.join(', ')}`);
    });
    console.log('\n=== END SETUP INSTRUCTIONS ===\n');
};

export default databaseSetup;
