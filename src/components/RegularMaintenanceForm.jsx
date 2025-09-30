import { useState } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { useServiceRequest } from '../hooks/useServiceRequest.js';

const RegularMaintenanceForm = ({ serviceName }) => {
  const [formData, setFormData] = useState({
    location: '',
    preferredDate: '',
    preferredTime: '',
    frequency: 'monthly',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  
  const { submitServiceRequest, isSubmitting, error, clearError } = useServiceRequest();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Preferred date is required';
    } else {
      const selectedDate = new Date(formData.preferredDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.preferredDate = 'Please select a future date';
      }
    }

    if (!formData.preferredTime) {
      newErrors.preferredTime = 'Preferred time is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Clear any previous errors
    clearError();
    
    // Submit service request
    const result = await submitServiceRequest(formData, 'regular-maintenance');
    
    if (result.success) {
      setSubmissionResult(result);
      setIsSubmitted(true);
    } else {
      // Error is handled by the hook and displayed below
      console.error('Submission failed:', result.error);
    }
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaPaperPlane className="text-white text-2xl" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Maintenance Request Submitted Successfully!</h3>
        <p className="text-blue-200 mb-6">
          Thank you for your regular maintenance service request. Our team will contact you within 24 hours to confirm your appointment.
        </p>
        <div className="bg-blue-500/20 rounded-lg p-4 max-w-md mx-auto">
          <h4 className="text-white font-semibold mb-2">Request Details:</h4>
          <p className="text-blue-100 text-sm mb-1"><strong>Request ID:</strong> {submissionResult?.data?.$id}</p>
          <p className="text-blue-100 text-sm mb-1"><strong>Location:</strong> {formData.location}</p>
          <p className="text-blue-100 text-sm mb-1"><strong>Date:</strong> {new Date(formData.preferredDate).toLocaleDateString()}</p>
          <p className="text-blue-100 text-sm mb-1"><strong>Time:</strong> {formData.preferredTime}</p>
          <p className="text-blue-100 text-sm mb-1"><strong>Frequency:</strong> {formData.frequency}</p>
          {formData.notes && <p className="text-blue-100 text-sm"><strong>Notes:</strong> {formData.notes}</p>}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-2xl font-bold text-white mb-6">Regular Maintenance Service Request Form</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-white mb-2">
            <FaMapMarkerAlt className="inline mr-2" />
            Service Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white placeholder-gray-300 ${
              errors.location ? 'border-red-400' : 'border-gray-300'
            }`}
            placeholder="Enter the address where maintenance is needed"
          />
          {errors.location && <p className="text-red-400 text-sm mt-1">{errors.location}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="preferredDate" className="block text-sm font-medium text-white mb-2">
              <FaCalendarAlt className="inline mr-2" />
              Preferred Date
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              value={formData.preferredDate}
              onChange={handleInputChange}
              min={getMinDate()}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white ${
                errors.preferredDate ? 'border-red-400' : 'border-gray-300'
              }`}
            />
            {errors.preferredDate && <p className="text-red-400 text-sm mt-1">{errors.preferredDate}</p>}
          </div>

          <div>
            <label htmlFor="preferredTime" className="block text-sm font-medium text-white mb-2">
              <FaClock className="inline mr-2" />
              Preferred Time
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white ${
                errors.preferredTime ? 'border-red-400' : 'border-gray-300'
              }`}
            >
              <option value="" className="bg-gray-800">Select preferred time</option>
              <option value="08:00" className="bg-gray-800">8:00 AM</option>
              <option value="09:00" className="bg-gray-800">9:00 AM</option>
              <option value="10:00" className="bg-gray-800">10:00 AM</option>
              <option value="11:00" className="bg-gray-800">11:00 AM</option>
              <option value="12:00" className="bg-gray-800">12:00 PM</option>
              <option value="13:00" className="bg-gray-800">1:00 PM</option>
              <option value="14:00" className="bg-gray-800">2:00 PM</option>
              <option value="15:00" className="bg-gray-800">3:00 PM</option>
              <option value="16:00" className="bg-gray-800">4:00 PM</option>
              <option value="17:00" className="bg-gray-800">5:00 PM</option>
            </select>
            {errors.preferredTime && <p className="text-red-400 text-sm mt-1">{errors.preferredTime}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="frequency" className="block text-sm font-medium text-white mb-2">
            Maintenance Frequency
          </label>
          <select
            id="frequency"
            name="frequency"
            value={formData.frequency}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white"
          >
            <option value="weekly" className="bg-gray-800">Weekly</option>
            <option value="monthly" className="bg-gray-800">Monthly</option>
            <option value="quarterly" className="bg-gray-800">Quarterly</option>
            <option value="biannually" className="bg-gray-800">Twice a Year</option>
            <option value="annually" className="bg-gray-800">Annually</option>
          </select>
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-white mb-2">
            Additional Notes (Optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white placeholder-gray-300 resize-none"
            placeholder="Any specific requirements or notes for the maintenance service..."
          />
        </div>

        <div className="bg-green-500/20 rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">Maintenance Benefits:</h4>
          <ul className="text-blue-100 text-sm space-y-1">
            <li>• Prevents costly emergency repairs</li>
            <li>• Extends the life of your drainage system</li>
            <li>• Reduces the risk of blockages and backups</li>
            <li>• Professional inspection and cleaning</li>
            <li>• Flexible scheduling to fit your needs</li>
            <li>• Cost-effective maintenance plans available</li>
          </ul>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-400 rounded-lg p-4 mb-6">
            <p className="text-red-200 text-sm">
              <strong>Error:</strong> {error}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Submitting Request...
            </>
          ) : (
            <>
              <FaPaperPlane className="mr-2" />
              Schedule Maintenance Service
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default RegularMaintenanceForm;
