import { useState } from 'react';
import { runAllTests, testDatabaseConnection } from '../utils/testDatabaseIntegration.js';
import { printSetupInstructions } from '../utils/databaseSetup.js';

const DatabaseTestComponent = () => {
  const [testResults, setTestResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRunTests = async () => {
    setIsRunning(true);
    setTestResults(null);
    
    try {
      const results = await runAllTests();
      setTestResults(results);
    } catch (error) {
      setTestResults({
        success: false,
        message: 'Test execution failed',
        error: error.message
      });
    } finally {
      setIsRunning(false);
    }
  };

  const handleConnectionTest = async () => {
    setIsRunning(true);
    setTestResults(null);
    
    try {
      const result = await testDatabaseConnection();
      setTestResults(result);
    } catch (error) {
      setTestResults({
        success: false,
        message: 'Connection test failed',
        error: error.message
      });
    } finally {
      setIsRunning(false);
    }
  };

  const handleShowInstructions = () => {
    printSetupInstructions();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-white mb-6">Database Integration Test</h2>
        
        <div className="space-y-4 mb-8">
          <button
            onClick={handleConnectionTest}
            disabled={isRunning}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg transition-colors mr-4"
          >
            {isRunning ? 'Testing...' : 'Test Connection'}
          </button>
          
          <button
            onClick={handleRunTests}
            disabled={isRunning}
            className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-6 py-3 rounded-lg transition-colors mr-4"
          >
            {isRunning ? 'Running Tests...' : 'Run All Tests'}
          </button>
          
          <button
            onClick={handleShowInstructions}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Show Setup Instructions
          </button>
        </div>

        {testResults && (
          <div className={`rounded-lg p-6 ${
            testResults.success 
              ? 'bg-green-500/20 border border-green-400' 
              : 'bg-red-500/20 border border-red-400'
          }`}>
            <h3 className={`text-xl font-semibold mb-4 ${
              testResults.success ? 'text-green-200' : 'text-red-200'
            }`}>
              {testResults.success ? '✅ Test Results' : '❌ Test Failed'}
            </h3>
            
            <div className="space-y-2">
              <p className={`text-sm ${
                testResults.success ? 'text-green-100' : 'text-red-100'
              }`}>
                <strong>Status:</strong> {testResults.message}
              </p>
              
              {testResults.testsPassed && (
                <p className="text-green-100 text-sm">
                  <strong>Tests Passed:</strong> {testResults.testsPassed}
                </p>
              )}
              
              {testResults.error && (
                <p className="text-red-100 text-sm">
                  <strong>Error:</strong> {testResults.error}
                </p>
              )}
              
              {testResults.failedServices && testResults.failedServices.length > 0 && (
                <div className="mt-4">
                  <p className="text-red-100 text-sm font-semibold">Failed Services:</p>
                  <ul className="list-disc list-inside text-red-100 text-sm ml-4">
                    {testResults.failedServices.map((service, index) => (
                      <li key={index}>
                        {service.serviceType}: {service.error}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 bg-blue-500/20 rounded-lg p-6">
          <h3 className="text-white font-semibold mb-4">Database Setup Status</h3>
          <div className="text-blue-100 text-sm space-y-2">
            <p>• Make sure you have created the database and collection in Appwrite Console</p>
            <p>• Verify all required attributes are added to the collection</p>
            <p>• Check that collection permissions are set to allow public access</p>
            <p>• Ensure your environment variables are correctly configured</p>
          </div>
        </div>

        <div className="mt-6 bg-yellow-500/20 rounded-lg p-6">
          <h3 className="text-white font-semibold mb-4">Next Steps</h3>
          <div className="text-yellow-100 text-sm space-y-2">
            <p>1. Follow the setup instructions in DATABASE_SETUP.md</p>
            <p>2. Run the connection test to verify basic connectivity</p>
            <p>3. Run all tests to verify full functionality</p>
            <p>4. Test the service request forms in your application</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseTestComponent;
