import { useMemo } from 'react';
import { 
  FaWater, 
  FaTools, 
  FaCalendarAlt, 
  FaChartLine, 
  FaChartBar,
  FaClock,
  FaMapMarkerAlt,
  FaUser
} from 'react-icons/fa';
import { serviceUtils } from '../../lib/database.js';

const AdminAnalytics = ({ requests, stats }) => {
  // Calculate analytics data
  const analytics = useMemo(() => {
    const now = new Date();
    const last30Days = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Filter requests by date ranges
    const recent30Days = requests.filter(r => new Date(r.createdAt) >= last30Days);
    const recent7Days = requests.filter(r => new Date(r.createdAt) >= last7Days);

    // Service type distribution
    const serviceDistribution = {
      'drainage-cleaning': requests.filter(r => r.serviceType === 'drainage-cleaning').length,
      'sewer-blockage': requests.filter(r => r.serviceType === 'sewer-blockage').length,
      'regular-maintenance': requests.filter(r => r.serviceType === 'regular-maintenance').length
    };

    // Status distribution
    const statusDistribution = {
      pending: requests.filter(r => r.status === 'pending').length,
      confirmed: requests.filter(r => r.status === 'confirmed').length,
      'in-progress': requests.filter(r => r.status === 'in-progress').length,
      completed: requests.filter(r => r.status === 'completed').length,
      cancelled: requests.filter(r => r.status === 'cancelled').length
    };

    // Priority distribution
    const priorityDistribution = {
      low: requests.filter(r => r.priority === 'low').length,
      medium: requests.filter(r => r.priority === 'medium').length,
      high: requests.filter(r => r.priority === 'high').length,
      emergency: requests.filter(r => r.priority === 'emergency').length
    };

    // Daily requests for the last 7 days
    const dailyRequests = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayRequests = requests.filter(r => {
        const requestDate = new Date(r.createdAt);
        return requestDate.toDateString() === date.toDateString();
      });
      dailyRequests.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        count: dayRequests.length
      });
    }

    // Average response time (for completed requests)
    const completedRequests = requests.filter(r => r.status === 'completed' && r.completedAt);
    const avgResponseTime = completedRequests.length > 0 
      ? completedRequests.reduce((acc, r) => {
          const created = new Date(r.createdAt);
          const completed = new Date(r.completedAt);
          return acc + (completed - created) / (1000 * 60 * 60 * 24); // days
        }, 0) / completedRequests.length
      : 0;

    // Most common locations
    const locationCounts = {};
    requests.forEach(r => {
      const location = r.location.split(',')[0].trim(); // Get city/area
      locationCounts[location] = (locationCounts[location] || 0) + 1;
    });
    const topLocations = Object.entries(locationCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5);

    return {
      recent30Days: recent30Days.length,
      recent7Days: recent7Days.length,
      serviceDistribution,
      statusDistribution,
      priorityDistribution,
      dailyRequests,
      avgResponseTime: Math.round(avgResponseTime * 10) / 10,
      topLocations
    };
  }, [requests]);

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
      pending: 'text-yellow-400',
      confirmed: 'text-blue-400',
      'in-progress': 'text-orange-400',
      completed: 'text-green-400',
      cancelled: 'text-red-400'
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
        <h2 className="text-2xl font-bold text-white">Analytics Dashboard</h2>
        <div className="text-sm text-gray-400">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Last 30 Days</p>
              <p className="text-3xl font-bold text-white">{analytics.recent30Days}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <FaChartLine className="text-blue-400 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Last 7 Days</p>
              <p className="text-3xl font-bold text-white">{analytics.recent7Days}</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <FaChartBar className="text-green-400 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Avg Response Time</p>
              <p className="text-3xl font-bold text-white">{analytics.avgResponseTime}</p>
              <p className="text-gray-400 text-xs">days</p>
            </div>
            <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <FaClock className="text-orange-400 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Completion Rate</p>
              <p className="text-3xl font-bold text-white">
                {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <FaChartBar className="text-purple-400 text-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Service Type Distribution */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Service Type Distribution</h3>
          <div className="space-y-4">
            {Object.entries(analytics.serviceDistribution).map(([type, count]) => (
              <div key={type} className="flex items-center justify-between">
                <div className="flex items-center">
                  {getServiceIcon(type)}
                  <span className="ml-3 text-gray-300">
                    {serviceUtils.getServiceTypeDisplayName(type)}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${(count / stats.total) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-white font-semibold w-8 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Status Distribution</h3>
          <div className="space-y-4">
            {Object.entries(analytics.statusDistribution).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    status === 'pending' ? 'bg-yellow-400' :
                    status === 'confirmed' ? 'bg-blue-400' :
                    status === 'in-progress' ? 'bg-orange-400' :
                    status === 'completed' ? 'bg-green-400' :
                    'bg-red-400'
                  }`}></div>
                  <span className="text-gray-300">
                    {serviceUtils.getStatusDisplayName(status)}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        status === 'pending' ? 'bg-yellow-400' :
                        status === 'confirmed' ? 'bg-blue-400' :
                        status === 'in-progress' ? 'bg-orange-400' :
                        status === 'completed' ? 'bg-green-400' :
                        'bg-red-400'
                      }`}
                      style={{ width: `${(count / stats.total) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-white font-semibold w-8 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Requests Chart */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Daily Requests (Last 7 Days)</h3>
        <div className="flex items-end space-x-2 h-32">
          {analytics.dailyRequests.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="bg-blue-500 rounded-t w-full transition-all duration-300 hover:bg-blue-400"
                style={{ height: `${Math.max((day.count / Math.max(...analytics.dailyRequests.map(d => d.count))) * 100, 5)}%` }}
                title={`${day.date}: ${day.count} requests`}
              ></div>
              <span className="text-xs text-gray-400 mt-2">{day.date}</span>
              <span className="text-xs text-white font-semibold">{day.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Locations and Priority Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Locations */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <FaMapMarkerAlt className="mr-2" />
            Top Locations
          </h3>
          <div className="space-y-3">
            {analytics.topLocations.map(([location, count], index) => (
              <div key={location} className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-gray-400 text-sm w-6">#{index + 1}</span>
                  <span className="text-gray-300 ml-2">{location}</span>
                </div>
                <span className="text-white font-semibold">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Distribution */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Priority Distribution</h3>
          <div className="space-y-4">
            {Object.entries(analytics.priorityDistribution).map(([priority, count]) => (
              <div key={priority} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    priority === 'low' ? 'bg-gray-400' :
                    priority === 'medium' ? 'bg-blue-400' :
                    priority === 'high' ? 'bg-orange-400' :
                    'bg-red-400'
                  }`}></div>
                  <span className="text-gray-300">
                    {serviceUtils.getPriorityDisplayName(priority)}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        priority === 'low' ? 'bg-gray-400' :
                        priority === 'medium' ? 'bg-blue-400' :
                        priority === 'high' ? 'bg-orange-400' :
                        'bg-red-400'
                      }`}
                      style={{ width: `${(count / stats.total) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-white font-semibold w-8 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Summary Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{stats.total}</p>
            <p className="text-gray-400 text-sm">Total Requests</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{analytics.avgResponseTime}</p>
            <p className="text-gray-400 text-sm">Avg Response Time (days)</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">
              {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
            </p>
            <p className="text-gray-400 text-sm">Completion Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
