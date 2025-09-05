const { test, expect } = require('../../src/fixtures/test.fixture');

test.describe('Debug Endpoint Discovery', () => {
  
  test('Check available sales-crm endpoints', async ({ authenticatedApiUtils, config }) => {
    console.log('API Base URL:', config.apiUrl);
    
    // Test different possible endpoints
    const possibleEndpoints = [
      '/sales-crm/red_vacancy',
      '/sales-crm/red-vacancy',
      '/sales-crm/vacancy/red',
      '/sales-crm/vacancies/red',
      '/crm/red_vacancy',
      '/crm/red-vacancy',
      '/vacancy/red',
      '/vacancies/red',
      '/red-vacancy',
      '/red_vacancy'
    ];

    for (const endpoint of possibleEndpoints) {
      try {
        console.log(`\nTesting endpoint: ${endpoint}`);
        const response = await authenticatedApiUtils.post(endpoint, {});
        
        console.log(`✅ ${endpoint} - Status: ${response.status()}`);
        
        if (response.status() === 200) {
          const data = await authenticatedApiUtils.getJsonResponse(response);
          console.log('Response:', JSON.stringify(data, null, 2));
          break;
        }
        
      } catch (error) {
        if (error.message.includes('404')) {
          console.log(`❌ ${endpoint} - 404 Not Found`);
        } else if (error.message.includes('400')) {
          console.log(`⚠️  ${endpoint} - 400 Bad Request (endpoint exists but wrong payload)`);
        } else if (error.message.includes('405')) {
          console.log(`⚠️  ${endpoint} - 405 Method Not Allowed (maybe GET instead of POST)`);
        } else {
          console.log(`❌ ${endpoint} - Error: ${error.message}`);
        }
      }
    }
  });

  test('Check if endpoint exists with GET first', async ({ authenticatedApiUtils }) => {
    const endpoints = [
      '/sales-crm/red_vacancy',
      '/sales-crm/red-vacancy'
    ];

    for (const endpoint of endpoints) {
      try {
        console.log(`\nTesting GET for: ${endpoint}`);
        const response = await authenticatedApiUtils.get(endpoint);
        console.log(`✅ GET ${endpoint} - Status: ${response.status()}`);
        
      } catch (error) {
        console.log(`❌ GET ${endpoint} - Error: ${error.message}`);
      }
    }
  });

  test('Check API documentation or health endpoints', async ({ authenticatedApiUtils }) => {
    const infoEndpoints = [
      '/',
      '/health',
      '/info',
      '/swagger',
      '/swagger-ui',
      '/v2/api-docs',
      '/v3/api-docs',
      '/actuator',
      '/actuator/health'
    ];

    for (const endpoint of infoEndpoints) {
      try {
        const response = await authenticatedApiUtils.get(endpoint);
        console.log(`ℹ️  ${endpoint} - Status: ${response.status()}`);
        
        if (response.status() === 200) {
          try {
            const data = await authenticatedApiUtils.getJsonResponse(response);
            console.log('Response sample:', JSON.stringify(data).substring(0, 200) + '...');
          } catch {
            console.log('Response: (non-JSON)');
          }
        }
      } catch (error) {
        console.log(`❌ ${endpoint} - Error: ${error.message}`);
      }
    }
  });
});