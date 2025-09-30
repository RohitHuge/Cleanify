import { Client, Databases, ID, Query } from 'appwrite';
import { PROJECT_ID, ENDPOINT } from '../config.js';

// Initialize Appwrite client
const client = new Client()
    .setEndpoint(ENDPOINT)
    .setProject(PROJECT_ID);

// Initialize Database service
export const databases = new Databases(client);

// Database and Collection IDs (you'll need to create these in Appwrite Console)
export const DATABASE_ID = '68dae7aa001b58b783cd';
export const COLLECTION_ID = 'service_requests';

// Service Request Schema
export const SERVICE_REQUEST_SCHEMA = {
    // Core fields
    userId: 'string',           // User who made the request
    userName: 'string',         // User's name for quick reference
    userEmail: 'string',        // User's email
    serviceType: 'string',      // 'drainage-cleaning', 'sewer-blockage', 'regular-maintenance'
    status: 'string',           // 'pending', 'confirmed', 'in-progress', 'completed', 'cancelled'
    priority: 'string',         // 'low', 'medium', 'high', 'emergency'
    
    // Location and contact
    location: 'string',         // Service address
    contactPhone: 'string',     // Optional contact phone
    
    // Scheduling
    preferredDate: 'string',    // ISO date string
    preferredTime: 'string',    // Time preference
    scheduledDate: 'string',    // Actual scheduled date
    scheduledTime: 'string',    // Actual scheduled time
    
    // Service-specific data (stored as JSON)
    serviceData: 'string',      // JSON string containing service-specific fields
    
    // Additional info
    description: 'string',      // Main description/complaint
    notes: 'string',            // Additional notes
    images: 'string',           // JSON array of image URLs/file IDs
    
    // Tracking
    assignedTechnician: 'string', // Technician assigned to the job
    estimatedCost: 'number',    // Estimated cost
    actualCost: 'number',       // Final cost
    completionNotes: 'string',  // Notes from technician
    
    // Timestamps
    createdAt: 'string',        // Request creation time
    updatedAt: 'string',        // Last update time
    completedAt: 'string'       // Completion time
};

// Service-specific data structures
export const SERVICE_DATA_TEMPLATES = {
    'drainage-cleaning': {
        urgency: 'medium',      // low, medium, high
        issueType: '',          // blockage, slow-drain, backup, etc.
        previousAttempts: '',   // What they've tried before
        affectedAreas: []       // Array of affected areas
    },
    'sewer-blockage': {
        urgency: 'high',        // Usually high for sewer issues
        blockageType: '',       // grease, roots, debris, etc.
        severity: '',           // minor, moderate, severe
        affectedFixtures: [],   // Toilets, sinks, etc.
        emergencyContact: ''    // Emergency contact info
    },
    'regular-maintenance': {
        frequency: 'monthly',   // weekly, monthly, quarterly, etc.
        maintenanceType: '',    // cleaning, inspection, repair
        previousService: '',    // Last service date
        specialRequirements: '' // Any special needs
    }
};

// Database service functions
export const databaseService = {
    // Create a new service request
    async createServiceRequest(requestData) {
        try {
            const documentId = ID.unique();
            const now = new Date().toISOString();
            
            // Prepare the document data
            const documentData = {
                userId: requestData.userId,
                userName: requestData.userName,
                userEmail: requestData.userEmail,
                serviceType: requestData.serviceType,
                status: 'pending',
                priority: requestData.priority || 'medium',
                location: requestData.location,
                contactPhone: requestData.contactPhone || '',
                preferredDate: requestData.preferredDate || '',
                preferredTime: requestData.preferredTime || '',
                scheduledDate: '',
                scheduledTime: '',
                serviceData: JSON.stringify(requestData.serviceData || {}),
                description: requestData.description || '',
                notes: requestData.notes || '',
                images: JSON.stringify(requestData.images || []),
                assignedTechnician: '',
                estimatedCost: 0,
                actualCost: 0,
                completionNotes: '',
                createdAt: now,
                updatedAt: now,
                completedAt: ''
            };

            const response = await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                documentId,
                documentData
            );

            return response;
        } catch (error) {
            console.error('Error creating service request:', error);
            throw new Error(error.message || 'Failed to create service request');
        }
    },

    // Get service requests for a user
    async getUserServiceRequests(userId, limit = 50) {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal('userId', userId),
                    Query.orderDesc('createdAt'),
                    Query.limit(limit)
                ]
            );

            return response.documents;
        } catch (error) {
            console.error('Error fetching user service requests:', error);
            throw new Error(error.message || 'Failed to fetch service requests');
        }
    },

    // Get all service requests (admin view)
    async getAllServiceRequests(limit = 100, offset = 0) {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.orderDesc('createdAt'),
                    Query.limit(limit),
                    Query.offset(offset)
                ]
            );

            return response.documents;
        } catch (error) {
            console.error('Error fetching all service requests:', error);
            throw new Error(error.message || 'Failed to fetch service requests');
        }
    },

    // Get service request by ID
    async getServiceRequest(requestId) {
        try {
            const response = await databases.getDocument(
                DATABASE_ID,
                COLLECTION_ID,
                requestId
            );

            return response;
        } catch (error) {
            console.error('Error fetching service request:', error);
            throw new Error(error.message || 'Failed to fetch service request');
        }
    },

    // Update service request
    async updateServiceRequest(requestId, updateData) {
        try {
            const now = new Date().toISOString();
            const documentData = {
                ...updateData,
                updatedAt: now
            };

            const response = await databases.updateDocument(
                DATABASE_ID,
                COLLECTION_ID,
                requestId,
                documentData
            );

            return response;
        } catch (error) {
            console.error('Error updating service request:', error);
            throw new Error(error.message || 'Failed to update service request');
        }
    },

    // Delete service request
    async deleteServiceRequest(requestId) {
        try {
            const response = await databases.deleteDocument(
                DATABASE_ID,
                COLLECTION_ID,
                requestId
            );

            return response;
        } catch (error) {
            console.error('Error deleting service request:', error);
            throw new Error(error.message || 'Failed to delete service request');
        }
    },

    // Get service requests by status
    async getServiceRequestsByStatus(status, limit = 50) {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal('status', status),
                    Query.orderDesc('createdAt'),
                    Query.limit(limit)
                ]
            );

            return response.documents;
        } catch (error) {
            console.error('Error fetching service requests by status:', error);
            throw new Error(error.message || 'Failed to fetch service requests');
        }
    },

    // Get service requests by service type
    async getServiceRequestsByType(serviceType, limit = 50) {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal('serviceType', serviceType),
                    Query.orderDesc('createdAt'),
                    Query.limit(limit)
                ]
            );

            return response.documents;
        } catch (error) {
            console.error('Error fetching service requests by type:', error);
            throw new Error(error.message || 'Failed to fetch service requests');
        }
    },

    // Search service requests
    async searchServiceRequests(searchTerm, limit = 50) {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.search('description', searchTerm),
                    Query.orderDesc('createdAt'),
                    Query.limit(limit)
                ]
            );

            return response.documents;
        } catch (error) {
            console.error('Error searching service requests:', error);
            throw new Error(error.message || 'Failed to search service requests');
        }
    }
};

// Utility functions
export const serviceUtils = {
    // Parse service data from JSON string
    parseServiceData(serviceDataString) {
        try {
            return JSON.parse(serviceDataString || '{}');
        } catch (error) {
            console.error('Error parsing service data:', error);
            return {};
        }
    },

    // Parse images from JSON string
    parseImages(imagesString) {
        try {
            return JSON.parse(imagesString || '[]');
        } catch (error) {
            console.error('Error parsing images:', error);
            return [];
        }
    },

    // Get service type display name
    getServiceTypeDisplayName(serviceType) {
        const displayNames = {
            'drainage-cleaning': 'Drainage Cleaning',
            'sewer-blockage': 'Sewer Blockage',
            'regular-maintenance': 'Regular Maintenance'
        };
        return displayNames[serviceType] || serviceType;
    },

    // Get status display name
    getStatusDisplayName(status) {
        const displayNames = {
            'pending': 'Pending',
            'confirmed': 'Confirmed',
            'in-progress': 'In Progress',
            'completed': 'Completed',
            'cancelled': 'Cancelled'
        };
        return displayNames[status] || status;
    },

    // Get priority display name
    getPriorityDisplayName(priority) {
        const displayNames = {
            'low': 'Low',
            'medium': 'Medium',
            'high': 'High',
            'emergency': 'Emergency'
        };
        return displayNames[priority] || priority;
    }
};

export default databaseService;
