import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { databaseService, serviceUtils } from '../lib/database.js';
import { isUserAdmin } from '../utils/adminUtils.js';
import AdminSidebar from '../components/admin/AdminSidebar.jsx';
import AdminHeader from '../components/admin/AdminHeader.jsx';
import DashboardOverview from '../components/admin/DashboardOverview.jsx';
import ServiceRequestsTable from '../components/admin/ServiceRequestsTable.jsx';
import AdminAnalytics from '../components/admin/AdminAnalytics.jsx';
import AdminSettings from '../components/admin/AdminSettings.jsx';
import AdminLabelTest from '../components/AdminLabelTest.jsx';

const AdminDashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [serviceRequests, setServiceRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    cancelled: 0
  });

  // Check if user is admin by checking for 'admin' label in Appwrite
  const isAdmin = isUserAdmin(user);

  useEffect(() => {
    if (user && isAdmin) {
      loadServiceRequests();
    }
  }, [user, isAdmin]);

  const loadServiceRequests = async () => {
    try {
      setLoading(true);
      const requests = await databaseService.getAllServiceRequests(100);
      setServiceRequests(requests);
      calculateStats(requests);
    } catch (error) {
      console.error('Error loading service requests:', error);
      setError('Failed to load service requests');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (requests) => {
    const stats = {
      total: requests.length,
      pending: requests.filter(r => r.status === 'pending').length,
      inProgress: requests.filter(r => r.status === 'in-progress').length,
      completed: requests.filter(r => r.status === 'completed').length,
      cancelled: requests.filter(r => r.status === 'cancelled').length
    };
    setStats(stats);
  };

  const handleUpdateRequest = async (requestId, updateData) => {
    try {
      await databaseService.updateServiceRequest(requestId, updateData);
      await loadServiceRequests(); // Refresh data
    } catch (error) {
      console.error('Error updating request:', error);
      setError('Failed to update request');
    }
  };

  const handleDeleteRequest = async (requestId) => {
    if (window.confirm('Are you sure you want to delete this request?')) {
      try {
        await databaseService.deleteServiceRequest(requestId);
        await loadServiceRequests(); // Refresh data
      } catch (error) {
        console.error('Error deleting request:', error);
        setError('Failed to delete request');
      }
    }
  };

  const handleRefresh = () => {
    loadServiceRequests();
  };

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // If not logged in, show login message
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-300">Please log in to access the admin dashboard.</p>
        </div>
      </div>
    );
  }

  // If not admin, show unauthorized message
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Unauthorized Access</h1>
          <p className="text-gray-300">You don't have permission to access the admin dashboard.</p>
        </div>
      </div>
    );
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <DashboardOverview
            stats={stats}
            recentRequests={serviceRequests.slice(0, 5)}
            onRefresh={handleRefresh}
          />
        );
      case 'requests':
        return (
          <ServiceRequestsTable
            requests={serviceRequests}
            loading={loading}
            onUpdateRequest={handleUpdateRequest}
            onDeleteRequest={handleDeleteRequest}
            onRefresh={handleRefresh}
          />
        );
      case 'analytics':
        return (
          <AdminAnalytics
            requests={serviceRequests}
            stats={stats}
          />
        );
      case 'settings':
        return (
          <AdminSettings />
        );
      case 'test':
        return (
          <AdminLabelTest />
        );
      default:
        return (
          <DashboardOverview
            stats={stats}
            recentRequests={serviceRequests.slice(0, 5)}
            onRefresh={handleRefresh}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <AdminHeader 
        user={user}
        onRefresh={handleRefresh}
        loading={loading}
      />
      
      <div className="flex">
        <AdminSidebar 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          stats={stats}
        />
        
        <main className="flex-1 p-6">
          {error && (
            <div className="bg-red-500/20 border border-red-400 rounded-lg p-4 mb-6">
              <p className="text-red-200">{error}</p>
              <button
                onClick={() => setError(null)}
                className="text-red-300 hover:text-red-200 text-sm mt-2"
              >
                Dismiss
              </button>
            </div>
          )}
          
          {renderActiveTab()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
