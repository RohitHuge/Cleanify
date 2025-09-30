// Test utility for database integration
import { databaseService, serviceUtils } from '../lib/database.js';
import { databaseSetup, printSetupInstructions } from './databaseSetup.js';

// Test database integration
export const testDatabaseIntegration = async () => {
  console.log('=== TESTING CLEANIFY DATABASE INTEGRATION ===\n');
  
  try {
    // 1. Check setup status
    console.log('1. Checking database setup status...');
    const setupStatus = await databaseSetup.getSetupStatus();
    console.log('Database exists:', setupStatus.database.exists);
    console.log('Collection exists:', setupStatus.collection.exists);
    console.log('Connection successful:', setupStatus.connection.success);
    
    if (!setupStatus.isFullySetup) {
      console.log('\n❌ Database setup incomplete. Please follow the setup instructions:');
      printSetupInstructions();
      return { success: false, message: 'Database setup required' };
    }
    
    console.log('✅ Database setup is complete\n');
    
    // 2. Test creating a sample service request
    console.log('2. Testing service request creation...');
    const sampleRequest = {
      userId: 'test-user-123',
      userName: 'Test User',
      userEmail: 'test@example.com',
      serviceType: 'drainage-cleaning',
      location: '123 Test Street, Test City',
      description: 'Test drainage cleaning request',
      serviceData: {
        urgency: 'medium',
        issueType: 'blockage',
        previousAttempts: 'Tried plunger',
        affectedAreas: ['kitchen sink', 'bathroom']
      },
      priority: 'medium'
    };
    
    const createResult = await databaseService.createServiceRequest(sampleRequest);
    console.log('✅ Service request created successfully');
    console.log('Request ID:', createResult.$id);
    
    // 3. Test retrieving the request
    console.log('\n3. Testing service request retrieval...');
    const retrievedRequest = await databaseService.getServiceRequest(createResult.$id);
    console.log('✅ Service request retrieved successfully');
    console.log('Service Type:', retrievedRequest.serviceType);
    console.log('Status:', retrievedRequest.status);
    
    // 4. Test parsing service data
    console.log('\n4. Testing service data parsing...');
    const parsedServiceData = serviceUtils.parseServiceData(retrievedRequest.serviceData);
    console.log('✅ Service data parsed successfully');
    console.log('Parsed data:', parsedServiceData);
    
    // 5. Test updating the request
    console.log('\n5. Testing service request update...');
    const updateResult = await databaseService.updateServiceRequest(createResult.$id, {
      status: 'confirmed',
      assignedTechnician: 'John Doe'
    });
    console.log('✅ Service request updated successfully');
    console.log('New status:', updateResult.status);
    
    // 6. Test getting user requests
    console.log('\n6. Testing user service requests retrieval...');
    const userRequests = await databaseService.getUserServiceRequests('test-user-123');
    console.log('✅ User service requests retrieved successfully');
    console.log('Number of requests:', userRequests.length);
    
    // 7. Test searching requests
    console.log('\n7. Testing service request search...');
    const searchResults = await databaseService.searchServiceRequests('drainage');
    console.log('✅ Service request search completed successfully');
    console.log('Search results count:', searchResults.length);
    
    // 8. Clean up test data
    console.log('\n8. Cleaning up test data...');
    await databaseService.deleteServiceRequest(createResult.$id);
    console.log('✅ Test data cleaned up successfully');
    
    console.log('\n🎉 ALL DATABASE TESTS PASSED! 🎉');
    return { 
      success: true, 
      message: 'Database integration test completed successfully',
      testsPassed: 8
    };
    
  } catch (error) {
    console.error('\n❌ Database integration test failed:', error);
    return { 
      success: false, 
      message: 'Database integration test failed',
      error: error.message
    };
  }
};

// Test specific service types
export const testServiceTypes = async () => {
  console.log('\n=== TESTING SERVICE TYPES ===\n');
  
  const serviceTypes = ['drainage-cleaning', 'sewer-blockage', 'regular-maintenance'];
  const results = [];
  
  for (const serviceType of serviceTypes) {
    try {
      console.log(`Testing ${serviceType}...`);
      
      const sampleRequest = {
        userId: 'test-user-456',
        userName: 'Test User',
        userEmail: 'test@example.com',
        serviceType: serviceType,
        location: '456 Test Avenue, Test City',
        description: `Test ${serviceType} request`,
        serviceData: getServiceDataTemplate(serviceType),
        priority: 'medium'
      };
      
      const createResult = await databaseService.createServiceRequest(sampleRequest);
      console.log(`✅ ${serviceType} request created successfully`);
      
      // Clean up
      await databaseService.deleteServiceRequest(createResult.$id);
      console.log(`✅ ${serviceType} test data cleaned up`);
      
      results.push({ serviceType, success: true });
      
    } catch (error) {
      console.error(`❌ ${serviceType} test failed:`, error.message);
      results.push({ serviceType, success: false, error: error.message });
    }
  }
  
  return results;
};

// Get service data template for testing
const getServiceDataTemplate = (serviceType) => {
  switch (serviceType) {
    case 'drainage-cleaning':
      return {
        urgency: 'medium',
        issueType: 'blockage',
        previousAttempts: 'Tried plunger',
        affectedAreas: ['kitchen sink']
      };
    case 'sewer-blockage':
      return {
        urgency: 'high',
        blockageType: 'grease',
        severity: 'moderate',
        affectedFixtures: ['toilet', 'sink'],
        emergencyContact: '555-0123'
      };
    case 'regular-maintenance':
      return {
        frequency: 'monthly',
        maintenanceType: 'cleaning',
        previousService: '2024-01-15',
        specialRequirements: 'None'
      };
    default:
      return {};
  }
};

// Test database connection only
export const testDatabaseConnection = async () => {
  console.log('Testing database connection...');
  const result = await databaseSetup.validateConnection();
  console.log(result.success ? '✅ Connection successful' : '❌ Connection failed');
  return result;
};

// Run all tests
export const runAllTests = async () => {
  console.log('🚀 Starting Cleanify Database Integration Tests...\n');
  
  const connectionTest = await testDatabaseConnection();
  if (!connectionTest.success) {
    console.log('❌ Database connection failed. Please check your setup.');
    return { success: false, message: 'Connection failed' };
  }
  
  const integrationTest = await testDatabaseIntegration();
  if (!integrationTest.success) {
    console.log('❌ Integration test failed.');
    return integrationTest;
  }
  
  const serviceTypeTest = await testServiceTypes();
  const failedServices = serviceTypeTest.filter(test => !test.success);
  
  if (failedServices.length > 0) {
    console.log('❌ Some service type tests failed:', failedServices);
    return { success: false, message: 'Service type tests failed', failedServices };
  }
  
  console.log('\n🎉 ALL TESTS PASSED! Your database integration is working perfectly! 🎉');
  return { success: true, message: 'All tests passed' };
};

export default {
  testDatabaseIntegration,
  testServiceTypes,
  testDatabaseConnection,
  runAllTests
};
