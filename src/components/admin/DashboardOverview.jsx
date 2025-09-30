import { 
  FaWater, 
  FaTools, 
  FaCalendarAlt, 
  FaExclamationTriangle, 
  FaCheckCircle, 
  FaClock,
  FaMapMarkerAlt,
  FaUser,
  FaSync
} from 'react-icons/fa';
import { serviceUtils } from '../../lib/database.js';

const DashboardOverview = ({ stats, recentRequests, onRefresh }) => {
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
      low: 'text-gray-400',
      medium: 'text-blue-400',
      high: 'text-orange-400',
      emergency: 'text-red-400'
    };
    return colors[priority] || colors.medium;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
        <button
          onClick={onRefresh}
          className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <FaSync className="mr-2" />
          Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Requests */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Requests</p>
              <p className="text-3xl font-bold text-white">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <FaClock className="text-blue-400 text-xl" />
            </div>
          </div>
        </div>

        {/* Pending Requests */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Pending</p>
              <p className="text-3xl font-bold text-yellow-400">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <FaExclamationTriangle className="text-yellow-400 text-xl" />
            </div>
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">In Progress</p>
              <p className="text-3xl font-bold text-orange-400">{stats.inProgress}</p>
            </div>
            <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <FaClock className="text-orange-400 text-xl" />
            </div>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Completed</p>
              <p className="text-3xl font-bold text-green-400">{stats.completed}</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <FaCheckCircle className="text-green-400 text-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Service Type Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Service Types */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Service Types</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FaWater className="text-blue-400 mr-3" />
                <span className="text-gray-300">Drainage Cleaning</span>
              </div>
              <span className="text-white font-semibold">
                {recentRequests.filter(r => r.serviceType === 'drainage-cleaning').length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FaTools className="text-purple-400 mr-3" />
                <span className="text-gray-300">Sewer Blockage</span>
              </div>
              <span className="text-white font-semibold">
                {recentRequests.filter(r => r.serviceType === 'sewer-blockage').length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FaCalendarAlt className="text-green-400 mr-3" />
                <span className="text-gray-300">Regular Maintenance</span>
              </div>
              <span className="text-white font-semibold">
                {recentRequests.filter(r => r.serviceType === 'regular-maintenance').length}
              </span>
            </div>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Status Distribution</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3"></div>
                <span className="text-gray-300">Pending</span>
              </div>
              <span className="text-white font-semibold">{stats.pending}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-400 rounded-full mr-3"></div>
                <span className="text-gray-300">Confirmed</span>
              </div>
              <span className="text-white font-semibold">
                {recentRequests.filter(r => r.status === 'confirmed').length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-orange-400 rounded-full mr-3"></div>
                <span className="text-gray-300">In Progress</span>
              </div>
              <span className="text-white font-semibold">{stats.inProgress}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-3"></div>
                <span className="text-gray-300">Completed</span>
              </div>
              <span className="text-white font-semibold">{stats.completed}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-400 rounded-full mr-3"></div>
                <span className="text-gray-300">Cancelled</span>
              </div>
              <span className="text-white font-semibold">{stats.cancelled}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Requests</h3>
        {recentRequests.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400">No recent requests found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentRequests.map((request) => (
              <div key={request.$id} className="bg-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {getServiceIcon(request.serviceType)}
                    <div>
                      <h4 className="text-white font-medium">
                        {serviceUtils.getServiceTypeDisplayName(request.serviceType)}
                      </h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span className="flex items-center">
                          <FaUser className="mr-1" />
                          {request.userName}
                        </span>
                        <span className="flex items-center">
                          <FaMapMarkerAlt className="mr-1" />
                          {request.location}
                        </span>
                        <span className="flex items-center">
                          <FaClock className="mr-1" />
                          {new Date(request.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(request.status)}`}>
                      {serviceUtils.getStatusDisplayName(request.status)}
                    </span>
                    <span className={`text-sm ${getPriorityColor(request.priority)}`}>
                      {serviceUtils.getPriorityDisplayName(request.priority)}
                    </span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-gray-300 text-sm line-clamp-2">{request.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
            <FaWater className="mr-2" />
            View All Requests
          </button>
          <button className="flex items-center justify-center p-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
            <FaCheckCircle className="mr-2" />
            Mark as Completed
          </button>
          <button className="flex items-center justify-center p-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
            <FaTools className="mr-2" />
            Assign Technician
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
