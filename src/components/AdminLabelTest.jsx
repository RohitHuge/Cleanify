import { useAuth } from '../contexts/AuthContext.jsx';
import { isUserAdmin, getUserLabels, hasUserLabel } from '../utils/adminUtils.js';

const AdminLabelTest = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-yellow-500/20 border border-yellow-400 rounded-lg p-4">
        <h3 className="text-yellow-200 font-semibold mb-2">Admin Label Test</h3>
        <p className="text-yellow-100">Please log in to test admin label functionality.</p>
      </div>
    );
  }

  const userLabels = getUserLabels(user);
  const isAdmin = isUserAdmin(user);
  const hasAdminLabel = hasUserLabel(user, 'admin');

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-white font-semibold mb-4">Admin Label Test</h3>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-gray-300 font-medium mb-2">User Information</h4>
          <div className="bg-gray-700 rounded p-3 text-sm">
            <p className="text-white"><strong>Name:</strong> {user?.name || 'N/A'}</p>
            <p className="text-white"><strong>Email:</strong> {user?.email || 'N/A'}</p>
            <p className="text-white"><strong>User ID:</strong> {user?.$id || 'N/A'}</p>
          </div>
        </div>

        <div>
          <h4 className="text-gray-300 font-medium mb-2">Labels Information</h4>
          <div className="bg-gray-700 rounded p-3 text-sm">
            <p className="text-white"><strong>All Labels:</strong> {userLabels.length > 0 ? userLabels.join(', ') : 'No labels'}</p>
            <p className="text-white"><strong>Raw Labels Array:</strong> {JSON.stringify(userLabels)}</p>
          </div>
        </div>

        <div>
          <h4 className="text-gray-300 font-medium mb-2">Admin Status</h4>
          <div className="bg-gray-700 rounded p-3 text-sm">
            <p className={`font-medium ${isAdmin ? 'text-green-400' : 'text-red-400'}`}>
              <strong>Is Admin:</strong> {isAdmin ? 'YES' : 'NO'}
            </p>
            <p className={`font-medium ${hasAdminLabel ? 'text-green-400' : 'text-red-400'}`}>
              <strong>Has Admin Label:</strong> {hasAdminLabel ? 'YES' : 'NO'}
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-gray-300 font-medium mb-2">Access Status</h4>
          <div className="bg-gray-700 rounded p-3 text-sm">
            <p className={`font-medium ${isAdmin ? 'text-green-400' : 'text-red-400'}`}>
              <strong>Admin Dashboard Access:</strong> {isAdmin ? 'ALLOWED' : 'DENIED'}
            </p>
            <p className={`font-medium ${isAdmin ? 'text-green-400' : 'text-gray-400'}`}>
              <strong>Admin Button Visible:</strong> {isAdmin ? 'YES' : 'NO'}
            </p>
          </div>
        </div>

        {!isAdmin && (
          <div className="bg-red-500/20 border border-red-400 rounded p-3">
            <h4 className="text-red-200 font-medium mb-2">To Get Admin Access:</h4>
            <ol className="text-red-100 text-sm list-decimal list-inside space-y-1">
              <li>Go to Appwrite Console</li>
              <li>Navigate to Users section</li>
              <li>Find your user account</li>
              <li>Add "admin" label to your user</li>
              <li>Refresh this page</li>
            </ol>
          </div>
        )}

        <div className="bg-blue-500/20 border border-blue-400 rounded p-3">
          <h4 className="text-blue-200 font-medium mb-2">Debug Information</h4>
          <div className="text-blue-100 text-xs">
            <p><strong>Full User Object:</strong></p>
            <pre className="mt-2 bg-gray-800 p-2 rounded overflow-x-auto">
              {JSON.stringify(user, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLabelTest;
