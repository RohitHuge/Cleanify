import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaArrowLeft, FaWater, FaTools, FaCalendarAlt } from 'react-icons/fa';
import DrainageCleaningForm from '../components/DrainageCleaningForm';
import SewerBlockageForm from '../components/SewerBlockageForm';
import RegularMaintenanceForm from '../components/RegularMaintenanceForm';

const ServicePage = () => {
  const { serviceName } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const serviceConfig = {
    'drainage-cleaning': {
      title: 'Drainage Cleaning Service',
      description: 'Professional drainage cleaning and maintenance services',
      icon: FaWater,
      color: 'from-blue-500 to-blue-600',
      form: DrainageCleaningForm
    },
    'sewer-blockage': {
      title: 'Sewer Blockage Service',
      description: 'Complete sewer blockage removal and repair services',
      icon: FaTools,
      color: 'from-purple-500 to-purple-600',
      form: SewerBlockageForm
    },
    'regular-maintenance': {
      title: 'Regular Maintenance Service',
      description: 'Scheduled maintenance to prevent future issues',
      icon: FaCalendarAlt,
      color: 'from-green-500 to-green-600',
      form: RegularMaintenanceForm
    }
  };

  const service = serviceConfig[serviceName];

  if (!service) {
    return (
      <div className="min-h-screen blurred-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
          <p className="text-blue-200 mb-8">The requested service does not exist.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const IconComponent = service.icon;
  const FormComponent = service.form;

  return (
    <div className="min-h-screen blurred-bg">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center text-white hover:text-blue-300 transition-colors mr-6"
            >
              <FaArrowLeft className="mr-2" />
              Back to Services
            </button>
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">Cleanify</h1>
              <span className="ml-2 text-blue-200 text-sm">Professional Drainage Services</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Service Header */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <div className="flex items-center mb-6">
            <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mr-6`}>
              <IconComponent className="text-white text-2xl" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">{service.title}</h2>
              <p className="text-blue-200 text-lg">{service.description}</p>
            </div>
          </div>
          
          <div className="bg-blue-500/20 rounded-lg p-4">
            <p className="text-blue-100">
              <strong>Welcome, {user?.name || 'User'}!</strong> Please fill out the form below to request this service. 
              Our team will contact you within 24 hours to schedule your appointment.
            </p>
          </div>
        </div>

        {/* Service Form */}
        <div className="glass-card rounded-2xl p-8">
          <FormComponent serviceName={serviceName} />
        </div>
      </main>
    </div>
  );
};

export default ServicePage;
