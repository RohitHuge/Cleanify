import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaWater, FaTools, FaCalendarAlt, FaArrowRight, FaCog } from 'react-icons/fa';
import { isUserAdmin } from '../utils/adminUtils.js';

const HomePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const services = [
    {
      id: 'drainage-cleaning',
      name: 'Drainage Cleaning',
      description: 'Professional drainage cleaning and maintenance services',
      icon: FaWater,
      color: 'from-blue-500 to-blue-600',
      features: ['Emergency Service', '24/7 Availability', 'Expert Technicians']
    },
    {
      id: 'sewer-blockage',
      name: 'Sewer Blockage',
      description: 'Complete sewer blockage removal and repair services',
      icon: FaTools,
      color: 'from-purple-500 to-purple-600',
      features: ['Advanced Equipment', 'Root Removal', 'Camera Inspection']
    },
    {
      id: 'regular-maintenance',
      name: 'Regular Maintenance',
      description: 'Scheduled maintenance to prevent future issues',
      icon: FaCalendarAlt,
      color: 'from-green-500 to-green-600',
      features: ['Scheduled Visits', 'Preventive Care', 'Cost Savings']
    }
  ];

  const handleServiceClick = (serviceId) => {
    navigate(`/service/${serviceId}`);
  };

  // Check if user is admin by checking for 'admin' label in Appwrite
  const isAdmin = isUserAdmin(user);

  return (
    <div className="min-h-screen blurred-bg">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">Cleanify</h1>
              <span className="ml-2 text-blue-200 text-sm">Professional Drainage Services</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-white">Welcome, {user?.name || 'User'}</span>
              {isAdmin && (
                <button
                  onClick={() => navigate('/admin')}
                  className="flex items-center bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <FaCog className="mr-2" />
                  Admin Dashboard
                </button>
              )}
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Professional Drainage Solutions
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Expert drainage services to keep your property flowing smoothly. 
            From emergency repairs to regular maintenance, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="glass-card rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer group"
                onClick={() => handleServiceClick(service.id)}
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="text-white text-2xl" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.name}
                </h3>
                
                <p className="text-blue-100 mb-4">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-blue-200 text-sm">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center text-blue-300 group-hover:text-white transition-colors">
                  <span className="text-sm font-medium">Request Service</span>
                  <FaArrowRight className="ml-2 text-sm group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="glass-card rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-blue-200">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-blue-200">Emergency Service</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">10+</div>
              <div className="text-blue-200">Years Experience</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
