import { useState, useRef } from 'react';
import { FaMapMarkerAlt, FaComment, FaCamera, FaPaperPlane, FaUpload } from 'react-icons/fa';
import { useServiceRequest } from '../hooks/useServiceRequest.js';

const SewerBlockageForm = ({ serviceName }) => {
  const [formData, setFormData] = useState({
    location: '',
    complaint: '',
    urgency: 'high',
    images: []
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const fileInputRef = useRef(null);
  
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

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => {
      const isValidType = file.type.startsWith('image/');
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB limit
      return isValidType && isValidSize;
    });

    if (validFiles.length !== files.length) {
      alert('Some files were skipped. Please ensure all files are images under 5MB.');
    }

    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...validFiles]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.complaint.trim()) {
      newErrors.complaint = 'Please describe the sewer blockage issue';
    } else if (formData.complaint.trim().length < 10) {
      newErrors.complaint = 'Please provide more details (at least 10 characters)';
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
    const result = await submitServiceRequest(formData, 'sewer-blockage');
    
    if (result.success) {
      setSubmissionResult(result);
      setIsSubmitted(true);
    } else {
      // Error is handled by the hook and displayed below
      console.error('Submission failed:', result.error);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaPaperPlane className="text-white text-2xl" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Request Submitted Successfully!</h3>
        <p className="text-blue-200 mb-6">
          Thank you for your sewer blockage service request. Our emergency team will contact you within 2 hours to schedule your appointment.
        </p>
        <div className="bg-blue-500/20 rounded-lg p-4 max-w-md mx-auto">
          <h4 className="text-white font-semibold mb-2">Request Details:</h4>
          <p className="text-blue-100 text-sm mb-1"><strong>Request ID:</strong> {submissionResult?.data?.$id}</p>
          <p className="text-blue-100 text-sm mb-1"><strong>Location:</strong> {formData.location}</p>
          <p className="text-blue-100 text-sm mb-1"><strong>Urgency:</strong> {formData.urgency}</p>
          <p className="text-blue-100 text-sm mb-1"><strong>Images:</strong> {formData.images.length} uploaded</p>
          <p className="text-blue-100 text-sm"><strong>Issue:</strong> {formData.complaint}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-2xl font-bold text-white mb-6">Sewer Blockage Service Request Form</h3>
      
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
            placeholder="Enter the address where service is needed"
          />
          {errors.location && <p className="text-red-400 text-sm mt-1">{errors.location}</p>}
        </div>

        <div>
          <label htmlFor="urgency" className="block text-sm font-medium text-white mb-2">
            Urgency Level
          </label>
          <select
            id="urgency"
            name="urgency"
            value={formData.urgency}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white"
          >
            <option value="high" className="bg-gray-800">High - Emergency service needed</option>
            <option value="medium" className="bg-gray-800">Medium - Within 24 hours</option>
            <option value="low" className="bg-gray-800">Low - Can wait a few days</option>
          </select>
        </div>

        <div>
          <label htmlFor="complaint" className="block text-sm font-medium text-white mb-2">
            <FaComment className="inline mr-2" />
            Describe the Sewer Blockage Issue
          </label>
          <textarea
            id="complaint"
            name="complaint"
            rows={4}
            value={formData.complaint}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white placeholder-gray-300 resize-none ${
              errors.complaint ? 'border-red-400' : 'border-gray-300'
            }`}
            placeholder="Please describe the sewer blockage problem in detail. Include information about when it started, what you've noticed, and any previous attempts to fix it."
          />
          {errors.complaint && <p className="text-red-400 text-sm mt-1">{errors.complaint}</p>}
          <p className="text-blue-200 text-sm mt-1">
            {formData.complaint.length}/500 characters
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">
            <FaCamera className="inline mr-2" />
            Upload Images (Optional)
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center mx-auto"
            >
              <FaUpload className="mr-2" />
              Choose Images
            </button>
            <p className="text-blue-200 text-sm mt-2">
              Upload up to 5 images (max 5MB each)
            </p>
          </div>
          
          {formData.images.length > 0 && (
            <div className="mt-4">
              <h4 className="text-white font-medium mb-2">Uploaded Images:</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {formData.images.map((file, index) => (
                  <div key={index} className="relative">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-purple-500/20 rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">What to Expect:</h4>
          <ul className="text-blue-100 text-sm space-y-1">
            <li>• Emergency response within 2 hours for urgent cases</li>
            <li>• Advanced camera inspection to locate the blockage</li>
            <li>• High-pressure water jetting and root removal</li>
            <li>• Complete sewer line cleaning and maintenance</li>
            <li>• Detailed report with before/after photos</li>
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
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Submitting Request...
            </>
          ) : (
            <>
              <FaPaperPlane className="mr-2" />
              Submit Emergency Request
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default SewerBlockageForm;
