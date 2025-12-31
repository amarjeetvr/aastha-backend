const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';
let authToken = '';
let userId = '';
let quotationId = '';

// Color codes for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  reset: '\x1b[0m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✓ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}✗ ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ ${msg}${colors.reset}`),
  warn: (msg) => console.log(`${colors.yellow}⚠ ${msg}${colors.reset}`)
};

// Test 1: Health Check
async function testHealthCheck() {
  try {
    log.info('Testing Health Check...');
    const response = await axios.get(`${BASE_URL}/api/health`);
    if (response.data.status === 'OK') {
      log.success('Health check passed');
      return true;
    }
  } catch (error) {
    log.error(`Health check failed: ${error.message}`);
    return false;
  }
}

// Test 2: Register User
async function testRegister() {
  try {
    log.info('Testing User Registration...');
    const userData = {
      fullName: 'Test User',
      email: `testuser${Date.now()}@example.com`,
      mobileNumber: '9876543210',
      password: 'password123',
      role: 'User'
    };
    
    const response = await axios.post(`${BASE_URL}/api/auth/register`, userData);
    
    if (response.data.success && response.data.data.token) {
      authToken = response.data.data.token;
      userId = response.data.data._id;
      log.success('User registration passed');
      log.info(`Token: ${authToken.substring(0, 20)}...`);
      log.info(`User ID: ${userId}`);
      return true;
    }
  } catch (error) {
    log.error(`Registration failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 3: Login User
async function testLogin() {
  try {
    log.info('Testing User Login...');
    
    // First register a known user
    const knownUser = {
      fullName: 'Known User',
      email: 'knownuser@example.com',
      mobileNumber: '1234567890',
      password: 'password123',
      role: 'User'
    };
    
    // Try to register (might fail if exists, that's ok)
    try {
      await axios.post(`${BASE_URL}/api/auth/register`, knownUser);
    } catch (e) {
      // User might already exist
    }
    
    // Now login
    const loginData = {
      email: 'knownuser@example.com',
      password: 'password123'
    };
    
    const response = await axios.post(`${BASE_URL}/api/auth/login`, loginData);
    
    if (response.data.success && response.data.data.token) {
      log.success('User login passed');
      return true;
    }
  } catch (error) {
    log.error(`Login failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 4: Get Current User
async function testGetMe() {
  try {
    log.info('Testing Get Current User...');
    const response = await axios.get(`${BASE_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    if (response.data.success) {
      log.success('Get current user passed');
      log.info(`User: ${response.data.data.fullName}`);
      return true;
    }
  } catch (error) {
    log.error(`Get current user failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 5: Create Quotation
async function testCreateQuotation() {
  try {
    log.info('Testing Create Quotation...');
    
    const quotationData = {
      quotationFor: 'Self',
      fullName: 'John Doe',
      dateOfBirth: '1990-01-01',
      age: 34,
      gender: 'Male',
      contactNumber: '9876543210',
      email: 'john.doe@example.com',
      address: '123 Main Street',
      city: 'Mumbai',
      pinCode: '400001',
      state: 'Maharashtra',
      country: 'India',
      bloodPressure: '120/80',
      height: '175 cm',
      weight: '70 kg',
      allergies: 'None',
      diabetes: 'No',
      hypertension: 'No',
      spO2: '98%',
      temperature: '98.6°F',
      preferredDoctor: 'Dr. Smith',
      sampleCollection: 'Home',
      medicineDelivery: 'Home',
      treatmentQuotation: 'Full body checkup',
      symptoms: 'Fever, cough',
      urgency: 'Normal',
      policyNumber: 'POL123456',
      policyHolderName: 'John Doe'
    };
    
    const response = await axios.post(`${BASE_URL}/api/quotations`, quotationData, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    if (response.data.success) {
      quotationId = response.data.data._id;
      log.success('Create quotation passed');
      log.info(`Quotation ID: ${quotationId}`);
      return true;
    }
  } catch (error) {
    log.error(`Create quotation failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 6: Get All Quotations
async function testGetAllQuotations() {
  try {
    log.info('Testing Get All Quotations...');
    const response = await axios.get(`${BASE_URL}/api/quotations`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    if (response.data.success) {
      log.success('Get all quotations passed');
      log.info(`Total quotations: ${response.data.count}`);
      return true;
    }
  } catch (error) {
    log.error(`Get all quotations failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 7: Get Quotation by ID
async function testGetQuotationById() {
  try {
    log.info('Testing Get Quotation by ID...');
    const response = await axios.get(`${BASE_URL}/api/quotations/${quotationId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    if (response.data.success) {
      log.success('Get quotation by ID passed');
      log.info(`Quotation for: ${response.data.data.quotationFor}`);
      return true;
    }
  } catch (error) {
    log.error(`Get quotation by ID failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 8: Get Quotations by User ID
async function testGetQuotationsByUserId() {
  try {
    log.info('Testing Get Quotations by User ID...');
    const response = await axios.get(`${BASE_URL}/api/quotations/user/${userId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    if (response.data.success) {
      log.success('Get quotations by user ID passed');
      log.info(`User quotations: ${response.data.count}`);
      return true;
    }
  } catch (error) {
    log.error(`Get quotations by user ID failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 9: Update Quotation
async function testUpdateQuotation() {
  try {
    log.info('Testing Update Quotation...');
    
    const updateData = {
      urgency: 'Urgent',
      symptoms: 'Severe fever, persistent cough',
      bloodPressure: '130/85'
    };
    
    const response = await axios.put(`${BASE_URL}/api/quotations/${quotationId}`, updateData, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    if (response.data.success) {
      log.success('Update quotation passed');
      log.info(`Updated urgency: ${response.data.data.urgency}`);
      return true;
    }
  } catch (error) {
    log.error(`Update quotation failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 10: Delete Quotation
async function testDeleteQuotation() {
  try {
    log.info('Testing Delete Quotation...');
    const response = await axios.delete(`${BASE_URL}/api/quotations/${quotationId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    if (response.data.success) {
      log.success('Delete quotation passed');
      return true;
    }
  } catch (error) {
    log.error(`Delete quotation failed: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

// Test 11: Role Authorization (Try with non-User role)
async function testRoleAuthorization() {
  try {
    log.info('Testing Role Authorization...');
    
    // Register an Admin user
    const adminData = {
      fullName: 'Admin User',
      email: `admin${Date.now()}@example.com`,
      mobileNumber: '5555555555',
      password: 'admin123',
      role: 'Admin'
    };
    
    const registerResponse = await axios.post(`${BASE_URL}/api/auth/register`, adminData);
    const adminToken = registerResponse.data.data.token;
    
    // Try to create quotation as Admin (should fail)
    try {
      await axios.post(`${BASE_URL}/api/quotations`, {
        quotationFor: 'Test',
        fullName: 'Test'
      }, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      log.error('Role authorization failed - Admin was able to create quotation');
      return false;
    } catch (error) {
      if (error.response?.status === 403) {
        log.success('Role authorization passed - Admin blocked from creating quotation');
        return true;
      }
    }
  } catch (error) {
    log.error(`Role authorization test failed: ${error.message}`);
    return false;
  }
}

// Test 12: Unauthorized Access
async function testUnauthorizedAccess() {
  try {
    log.info('Testing Unauthorized Access...');
    
    try {
      await axios.get(`${BASE_URL}/api/quotations`);
      log.error('Unauthorized access failed - Request succeeded without token');
      return false;
    } catch (error) {
      if (error.response?.status === 401) {
        log.success('Unauthorized access blocked correctly');
        return true;
      }
    }
  } catch (error) {
    log.error(`Unauthorized access test failed: ${error.message}`);
    return false;
  }
}

// Run all tests
async function runAllTests() {
  console.log('\n' + '='.repeat(60));
  console.log('  MEDICAL QUOTATION FORM BACKEND - API TEST SUITE');
  console.log('='.repeat(60) + '\n');
  
  const tests = [
    { name: 'Health Check', fn: testHealthCheck },
    { name: 'User Registration', fn: testRegister },
    { name: 'User Login', fn: testLogin },
    { name: 'Get Current User', fn: testGetMe },
    { name: 'Create Quotation', fn: testCreateQuotation },
    { name: 'Get All Quotations', fn: testGetAllQuotations },
    { name: 'Get Quotation by ID', fn: testGetQuotationById },
    { name: 'Get Quotations by User ID', fn: testGetQuotationsByUserId },
    { name: 'Update Quotation', fn: testUpdateQuotation },
    { name: 'Delete Quotation', fn: testDeleteQuotation },
    { name: 'Role Authorization', fn: testRoleAuthorization },
    { name: 'Unauthorized Access', fn: testUnauthorizedAccess }
  ];
  
  let passed = 0;
  let failed = 0;
  
  for (const test of tests) {
    console.log(`\n${'-'.repeat(60)}`);
    const result = await test.fn();
    if (result) {
      passed++;
    } else {
      failed++;
    }
    await new Promise(resolve => setTimeout(resolve, 500)); // Small delay between tests
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('  TEST RESULTS');
  console.log('='.repeat(60));
  console.log(`${colors.green}Passed: ${passed}${colors.reset}`);
  console.log(`${colors.red}Failed: ${failed}${colors.reset}`);
  console.log(`Total: ${tests.length}`);
  console.log('='.repeat(60) + '\n');
  
  if (failed === 0) {
    log.success('ALL TESTS PASSED! 🎉');
  } else {
    log.warn(`${failed} test(s) failed. Please review the errors above.`);
  }
}

// Start tests
runAllTests().catch(error => {
  log.error(`Test suite error: ${error.message}`);
  process.exit(1);
});
