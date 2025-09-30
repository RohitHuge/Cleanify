import { useState } from 'react';
import { databaseService } from '../lib/database.js';
import { useAuth } from '../contexts/AuthContext.jsx';

// Custom hook for managing service requests
export const useServiceRequest = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const { user } = useAuth();

    // Submit a service request
    const submitServiceRequest = async (formData, serviceType) => {
        setIsSubmitting(true);
        setError(null);

        try {
            // Validate user is logged in
            if (!user) {
                throw new Error('User must be logged in to submit service requests');
            }

            // Prepare service request data
            const requestData = {
                userId: user.$id,
                userName: user.name,
                userEmail: user.email,
                serviceType: serviceType,
                location: formData.location,
                contactPhone: formData.contactPhone || '',
                preferredDate: formData.preferredDate || '',
                preferredTime: formData.preferredTime || '',
                description: formData.complaint || formData.description || '',
                notes: formData.notes || '',
                images: formData.images || [],
                serviceData: prepareServiceData(formData, serviceType),
                priority: formData.urgency || formData.priority || 'medium'
            };

            // Submit to database
            const response = await databaseService.createServiceRequest(requestData);
            
            return {
                success: true,
                data: response,
                message: 'Service request submitted successfully!'
            };

        } catch (error) {
            console.error('Error submitting service request:', error);
            setError(error.message);
            return {
                success: false,
                error: error.message,
                message: 'Failed to submit service request'
            };
        } finally {
            setIsSubmitting(false);
        }
    };

    // Get user's service requests
    const getUserServiceRequests = async () => {
        try {
            if (!user) {
                throw new Error('User must be logged in');
            }
            return await databaseService.getUserServiceRequests(user.$id);
        } catch (error) {
            console.error('Error fetching user service requests:', error);
            setError(error.message);
            throw error;
        }
    };

    // Update service request status
    const updateServiceRequest = async (requestId, updateData) => {
        try {
            return await databaseService.updateServiceRequest(requestId, updateData);
        } catch (error) {
            console.error('Error updating service request:', error);
            setError(error.message);
            throw error;
        }
    };

    // Cancel service request
    const cancelServiceRequest = async (requestId) => {
        try {
            return await databaseService.updateServiceRequest(requestId, {
                status: 'cancelled',
                updatedAt: new Date().toISOString()
            });
        } catch (error) {
            console.error('Error cancelling service request:', error);
            setError(error.message);
            throw error;
        }
    };

    return {
        submitServiceRequest,
        getUserServiceRequests,
        updateServiceRequest,
        cancelServiceRequest,
        isSubmitting,
        error,
        clearError: () => setError(null)
    };
};

// Helper function to prepare service-specific data
const prepareServiceData = (formData, serviceType) => {
    const baseData = {
        urgency: formData.urgency || 'medium',
        priority: formData.priority || 'medium'
    };

    switch (serviceType) {
        case 'drainage-cleaning':
            return {
                ...baseData,
                issueType: formData.issueType || '',
                previousAttempts: formData.previousAttempts || '',
                affectedAreas: formData.affectedAreas || []
            };

        case 'sewer-blockage':
            return {
                ...baseData,
                urgency: formData.urgency || 'high', // Usually high for sewer issues
                blockageType: formData.blockageType || '',
                severity: formData.severity || '',
                affectedFixtures: formData.affectedFixtures || [],
                emergencyContact: formData.emergencyContact || ''
            };

        case 'regular-maintenance':
            return {
                ...baseData,
                frequency: formData.frequency || 'monthly',
                maintenanceType: formData.maintenanceType || '',
                previousService: formData.previousService || '',
                specialRequirements: formData.specialRequirements || ''
            };

        default:
            return baseData;
    }
};

export default useServiceRequest;
