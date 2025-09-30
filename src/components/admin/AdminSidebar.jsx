import { 
  FaTachometerAlt, 
  FaListAlt, 
  FaChartBar, 
  FaCog, 
  FaWater, 
  FaTools, 
  FaCalendarAlt,
  FaExclamationTriangle,
  FaBug
} from 'react-icons/fa';

const AdminSidebar = ({ activeTab, onTabChange, stats }) => {
  const menuItems = [
    {
      id: 'overview',
      label: 'Overview',
      icon: FaTachometerAlt,
      color: 'text-blue-400'
    },
    {
      id: 'requests',
      label: 'Service Requests',
      icon: FaListAlt,
      color: 'text-green-400',
      badge: stats?.total || 0
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: FaChartBar,
      color: 'text-purple-400'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: FaCog,
      color: 'text-gray-400'
    },
    {
      id: 'test',
      label: 'Label Test',
      icon: FaBug,
      color: 'text-yellow-400'
    }
  ];

  const serviceTypeStats = [
    {
      type: 'drainage-cleaning',
      label: 'Drainage Cleaning',
      icon: FaWater,
      color: 'text-blue-400',
      count: stats?.drainageCleaning || 0
    },
    {
      type: 'sewer-blockage',
      label: 'Sewer Blockage',
      icon: FaTools,
      color: 'text-purple-400',
      count: stats?.sewerBlockage || 0
    },
    {
      type: 'regular-maintenance',
      label: 'Maintenance',
      icon: FaCalendarAlt,
      color: 'text-green-400',
      count: stats?.regularMaintenance || 0
    }
  ];

  return (
    <div className="w-64 bg-gray-800 min-h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold text-white">Cleanify Admin</h1>
        <p className="text-gray-400 text-sm">Service Management</p>
      </div>

      {/* Main Navigation */}
      <nav className="p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <div className="flex items-center">
                  <IconComponent className={`mr-3 ${activeTab === item.id ? 'text-white' : item.color}`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    activeTab === item.id 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-600 text-gray-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Service Type Stats */}
      <div className="p-4 border-t border-gray-700">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Service Types
        </h3>
        <div className="space-y-2">
          {serviceTypeStats.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.type}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-700/50"
              >
                <div className="flex items-center">
                  <IconComponent className={`mr-2 ${service.color}`} />
                  <span className="text-sm text-gray-300">{service.label}</span>
                </div>
                <span className="text-sm font-medium text-white">{service.count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Status Overview */}
      <div className="p-4 border-t border-gray-700">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Status Overview
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-yellow-500/20">
            <div className="flex items-center">
              <FaExclamationTriangle className="mr-2 text-yellow-400" />
              <span className="text-sm text-gray-300">Pending</span>
            </div>
            <span className="text-sm font-medium text-yellow-400">{stats?.pending || 0}</span>
          </div>
          
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-blue-500/20">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
              <span className="text-sm text-gray-300">In Progress</span>
            </div>
            <span className="text-sm font-medium text-blue-400">{stats?.inProgress || 0}</span>
          </div>
          
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-green-500/20">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span className="text-sm text-gray-300">Completed</span>
            </div>
            <span className="text-sm font-medium text-green-400">{stats?.completed || 0}</span>
          </div>
          
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-red-500/20">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
              <span className="text-sm text-gray-300">Cancelled</span>
            </div>
            <span className="text-sm font-medium text-red-400">{stats?.cancelled || 0}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-700">
        <p className="text-xs text-gray-500 text-center">
          Cleanify Admin Dashboard v1.0
        </p>
      </div>
    </div>
  );
};

export default AdminSidebar;
