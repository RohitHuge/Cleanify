import { useState, useMemo } from 'react';
import { 
  FaSearch, 
  FaEdit, 
  FaTrash, 
  FaEye, 
  FaSort, 
  FaSortUp, 
  FaSortDown,
  FaWater,
  FaTools,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaClock,
  FaSync
} from 'react-icons/fa';
import { serviceUtils } from '../../lib/database.js';
import RequestDetailsModal from './RequestDetailsModal.jsx';
import RequestEditModal from './RequestEditModal.jsx';

const ServiceRequestsTable = ({ 
  requests, 
  loading, 
  onUpdateRequest, 
  onDeleteRequest, 
  onRefresh 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceTypeFilter, setServiceTypeFilter] = useState('all');
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingRequest, setEditingRequest] = useState(null);

  // Filter and sort requests
  const filteredAndSortedRequests = useMemo(() => {
    let filtered = requests.filter(request => {
      const matchesSearch = 
        request.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.userEmail?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
      const matchesServiceType = serviceTypeFilter === 'all' || request.serviceType === serviceTypeFilter;

      return matchesSearch && matchesStatus && matchesServiceType;
    });

    // Sort requests
    filtered.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      // Handle date sorting
      if (sortField === 'createdAt' || sortField === 'updatedAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [requests, searchTerm, statusFilter, serviceTypeFilter, sortField, sortDirection]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return <FaSort className="text-gray-400" />;
    return sortDirection === 'asc' ? <FaSortUp className="text-blue-400" /> : <FaSortDown className="text-blue-400" />;
  };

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

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-400', label: 'Pending' },
      confirmed: { color: 'bg-blue-500/20 text-blue-400 border-blue-400', label: 'Confirmed' },
      'in-progress': { color: 'bg-orange-500/20 text-orange-400 border-orange-400', label: 'In Progress' },
      completed: { color: 'bg-green-500/20 text-green-400 border-green-400', label: 'Completed' },
      cancelled: { color: 'bg-red-500/20 text-red-400 border-red-400', label: 'Cancelled' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`px-2 py-1 text-xs rounded-full border ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      low: { color: 'bg-gray-500/20 text-gray-400', label: 'Low' },
      medium: { color: 'bg-blue-500/20 text-blue-400', label: 'Medium' },
      high: { color: 'bg-orange-500/20 text-orange-400', label: 'High' },
      emergency: { color: 'bg-red-500/20 text-red-400', label: 'Emergency' }
    };

    const config = priorityConfig[priority] || priorityConfig.medium;
    return (
      <span className={`px-2 py-1 text-xs rounded-full ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  const handleEditRequest = (request) => {
    setEditingRequest(request);
    setShowEditModal(true);
  };

  const handleSaveEdit = async (requestId, updateData) => {
    await onUpdateRequest(requestId, updateData);
    setShowEditModal(false);
    setEditingRequest(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Service Requests</h2>
        <div className="text-sm text-gray-400">
          Showing {filteredAndSortedRequests.length} of {requests.length} requests
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          {/* Service Type Filter */}
          <select
            value={serviceTypeFilter}
            onChange={(e) => setServiceTypeFilter(e.target.value)}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Services</option>
            <option value="drainage-cleaning">Drainage Cleaning</option>
            <option value="sewer-blockage">Sewer Blockage</option>
            <option value="regular-maintenance">Regular Maintenance</option>
          </select>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            className="flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <FaSync className="mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('serviceType')}
                    className="flex items-center space-x-1 hover:text-white"
                  >
                    <span>Service</span>
                    {getSortIcon('serviceType')}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('userName')}
                    className="flex items-center space-x-1 hover:text-white"
                  >
                    <span>Customer</span>
                    {getSortIcon('userName')}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('location')}
                    className="flex items-center space-x-1 hover:text-white"
                  >
                    <span>Location</span>
                    {getSortIcon('location')}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('status')}
                    className="flex items-center space-x-1 hover:text-white"
                  >
                    <span>Status</span>
                    {getSortIcon('status')}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('priority')}
                    className="flex items-center space-x-1 hover:text-white"
                  >
                    <span>Priority</span>
                    {getSortIcon('priority')}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('createdAt')}
                    className="flex items-center space-x-1 hover:text-white"
                  >
                    <span>Created</span>
                    {getSortIcon('createdAt')}
                  </button>
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {filteredAndSortedRequests.map((request) => (
                <tr key={request.$id} className="hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getServiceIcon(request.serviceType)}
                      <span className="ml-2 text-sm text-white">
                        {serviceUtils.getServiceTypeDisplayName(request.serviceType)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-white">{request.userName}</div>
                      <div className="text-sm text-gray-400">{request.userEmail}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-300">
                      <FaMapMarkerAlt className="mr-1 text-gray-400" />
                      <span className="truncate max-w-xs">{request.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(request.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getPriorityBadge(request.priority)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <div className="flex items-center">
                      <FaClock className="mr-1 text-gray-400" />
                      {new Date(request.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleViewDetails(request)}
                        className="text-blue-400 hover:text-blue-300 p-1"
                        title="View Details"
                      >
                        <FaEye />
                      </button>
                      <button
                        onClick={() => handleEditRequest(request)}
                        className="text-green-400 hover:text-green-300 p-1"
                        title="Edit Request"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => onDeleteRequest(request.$id)}
                        className="text-red-400 hover:text-red-300 p-1"
                        title="Delete Request"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAndSortedRequests.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg">No requests found</div>
            <div className="text-gray-500 text-sm mt-2">
              Try adjusting your search or filter criteria
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showDetailsModal && selectedRequest && (
        <RequestDetailsModal
          request={selectedRequest}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedRequest(null);
          }}
        />
      )}

      {showEditModal && editingRequest && (
        <RequestEditModal
          request={editingRequest}
          onSave={handleSaveEdit}
          onClose={() => {
            setShowEditModal(false);
            setEditingRequest(null);
          }}
        />
      )}
    </div>
  );
};

export default ServiceRequestsTable;
