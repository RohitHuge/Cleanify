import { FaTimes, FaUser, FaEnvelope, FaMapMarkerAlt, FaClock, FaTools, FaCalendarAlt, FaWater, FaExclamationTriangle, FaCheckCircle, FaEdit } from 'react-icons/fa';
import { serviceUtils } from '../../lib/database.js';

const RequestDetailsModal = ({ request, onClose }) => {
  const serviceData = serviceUtils.parseServiceData(request.serviceData);
  const images = serviceUtils.parseImages(request.images);

  const getServiceIcon = (serviceType) => {
    switch (serviceType) {
      case 'drainage-cleaning':
        return <FaWater className="text-blue-400" />;
      case 'sewer-blockage':
        return <FaTools className="text-purple-400" />;
      case 'regular-maintenance':
        return <FaCalendarAlt className="text-green-400" />;
      default:
        return <FaTools className="text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'text-yellow-400 bg-yellow-500/20',
      confirmed: 'text-blue-400 bg-blue-500/20',
      'in-progress': 'text-orange-400 bg-orange-500/20',
      completed: 'text-green-400 bg-green-500/20',
      cancelled: 'text-red-400 bg-red-500/20'
    };
    return colors[status] || colors.pending;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'text-gray-400 bg-gray-500/20',
      medium: 'text-blue-400 bg-blue-500/20',
      high: 'text-orange-400 bg-orange-500/20',
      emergency: 'text-red-400 bg-red-500/20'
    };
    return colors[priority] || colors.medium;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            {getServiceIcon(request.serviceType)}
            <div>
              <h2 className="text-xl font-bold text-white">
                {serviceUtils.getServiceTypeDisplayName(request.serviceType)}
              </h2>
              <p className="text-gray-400">Request #{request.$id.slice(-8)}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status and Priority */}
          <div className="flex items-center space-x-4">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
              {serviceUtils.getStatusDisplayName(request.status)}
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(request.priority)}`}>
              {serviceUtils.getPriorityDisplayName(request.priority)}
            </div>
            {request.assignedTechnician && (
              <div className="px-3 py-1 rounded-full text-sm font-medium bg-purple-500/20 text-purple-400">
                Assigned: {request.assignedTechnician}
              </div>
            )}
          </div>

          {/* Customer Information */}
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <FaUser className="mr-2" />
              Customer Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-400">Name</label>
                <p className="text-white">{request.userName}</p>
              </div>
              <div>
                <label className="text-sm text-gray-400">Email</label>
                <p className="text-white flex items-center">
                  <FaEnvelope className="mr-1 text-gray-400" />
                  {request.userEmail}
                </p>
              </div>
              {request.contactPhone && (
                <div>
                  <label className="text-sm text-gray-400">Phone</label>
                  <p className="text-white">{request.contactPhone}</p>
                </div>
              )}
            </div>
          </div>

          {/* Service Details */}
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <FaMapMarkerAlt className="mr-2" />
              Service Details
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400">Location</label>
                <p className="text-white">{request.location}</p>
              </div>
              
              <div>
                <label className="text-sm text-gray-400">Description</label>
                <p className="text-white bg-gray-600 p-3 rounded-lg">{request.description}</p>
              </div>

              {request.notes && (
                <div>
                  <label className="text-sm text-gray-400">Additional Notes</label>
                  <p className="text-white bg-gray-600 p-3 rounded-lg">{request.notes}</p>
                </div>
              )}

              {/* Service-specific data */}
              {Object.keys(serviceData).length > 0 && (
                <div>
                  <label className="text-sm text-gray-400">Service-Specific Information</label>
                  <div className="bg-gray-600 p-3 rounded-lg">
                    {Object.entries(serviceData).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-1">
                        <span className="text-gray-300 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}:
                        </span>
                        <span className="text-white">
                          {Array.isArray(value) ? value.join(', ') : String(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Scheduling */}
          {(request.preferredDate || request.scheduledDate) && (
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <FaClock className="mr-2" />
                Scheduling
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {request.preferredDate && (
                  <div>
                    <label className="text-sm text-gray-400">Preferred Date</label>
                    <p className="text-white">{new Date(request.preferredDate).toLocaleDateString()}</p>
                  </div>
                )}
                {request.preferredTime && (
                  <div>
                    <label className="text-sm text-gray-400">Preferred Time</label>
                    <p className="text-white">{request.preferredTime}</p>
                  </div>
                )}
                {request.scheduledDate && (
                  <div>
                    <label className="text-sm text-gray-400">Scheduled Date</label>
                    <p className="text-white">{new Date(request.scheduledDate).toLocaleDateString()}</p>
                  </div>
                )}
                {request.scheduledTime && (
                  <div>
                    <label className="text-sm text-gray-400">Scheduled Time</label>
                    <p className="text-white">{request.scheduledTime}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Images */}
          {images.length > 0 && (
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4">Attached Images</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`Attachment ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cost Information */}
          {(request.estimatedCost > 0 || request.actualCost > 0) && (
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4">Cost Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {request.estimatedCost > 0 && (
                  <div>
                    <label className="text-sm text-gray-400">Estimated Cost</label>
                    <p className="text-white text-lg font-semibold">${request.estimatedCost}</p>
                  </div>
                )}
                {request.actualCost > 0 && (
                  <div>
                    <label className="text-sm text-gray-400">Actual Cost</label>
                    <p className="text-white text-lg font-semibold">${request.actualCost}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Completion Notes */}
          {request.completionNotes && (
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <FaCheckCircle className="mr-2" />
                Completion Notes
              </h3>
              <p className="text-white bg-gray-600 p-3 rounded-lg">{request.completionNotes}</p>
            </div>
          )}

          {/* Timestamps */}
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Timeline</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Created:</span>
                <span className="text-white">{new Date(request.createdAt).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Updated:</span>
                <span className="text-white">{new Date(request.updatedAt).toLocaleString()}</span>
              </div>
              {request.completedAt && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Completed:</span>
                  <span className="text-white">{new Date(request.completedAt).toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-700">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequestDetailsModal;
