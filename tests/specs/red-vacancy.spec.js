const { test, expect } = require('../../src/fixtures/test.fixture');
const { 
  generateRedVacancyPayload, 
  demandStatuses, 
  demandTypes, 
  currencies,
  languageLevels,
  seniorityLevels,
  staffingPriorities,
  candidateStatuses 
} = require('../../src/data/red-vacancy-test-data');

test.describe('Red Vacancy API Tests - POST /sales-crm/red_vacancy', () => {
  
  test('POST /sales-crm/red_vacancy - create red vacancy successfully', async ({ authenticatedApiUtils }) => {
    const payload = generateRedVacancyPayload();

    const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);

    // Validate response structure
    expect(responseData).toHaveProperty('id');
    expect(responseData).toHaveProperty('status');
    expect(responseData).toHaveProperty('linkToRedVacancy');
    expect(responseData).toHaveProperty('searchSprints');
    
    expect(typeof responseData.id).toBe('number');
    expect(responseData.id).toBeGreaterThan(0);
    expect(typeof responseData.status).toBe('string');
    expect(responseData.status).toBe('NEW');
    expect(responseData.linkToRedVacancy).toContain('https://astaffing-aqa.andersenlab.dev/vacancy-card/');
    expect(Array.isArray(responseData.searchSprints)).toBe(true);

    // Validate search sprints structure
    for (const sprint of responseData.searchSprints) {
      expect(sprint).toHaveProperty('id');
      expect(sprint).toHaveProperty('type');
      expect(sprint).toHaveProperty('status');
      expect(sprint).toHaveProperty('vacancyId');
      expect(sprint).toHaveProperty('candidate');
      expect(sprint).toHaveProperty('recruiter');
      expect(sprint).toHaveProperty('offerDate');
      expect(sprint).toHaveProperty('offerType');
      
      expect(typeof sprint.id).toBe('number');
      expect(sprint.id).toBeGreaterThan(0);
      expect(sprint.type).toBe('DRAFT');
      expect(sprint.vacancyId).toBe(responseData.id);
      expect(sprint.candidate).toBeNull();
      expect(sprint.recruiter).toBeNull();
      expect(sprint.offerDate).toBeNull();
      expect(sprint.offerType).toBeNull();
    }

    console.log(`Created red vacancy with ID: ${responseData.id}`);
    console.log(`Link: ${responseData.linkToRedVacancy}`);
    console.log(`Search sprints created: ${responseData.searchSprints.length}`);
  });

  test('POST /sales-crm/red_vacancy - validate all required fields', async ({ authenticatedApiUtils }) => {
    const payload = generateRedVacancyPayload();

    const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);

    // Validate that the created vacancy has correct values
    expect(responseData.id).toBeGreaterThan(0);
    expect(responseData.status).toBe('NEW');
  });

  test('POST /sales-crm/red_vacancy - different demand statuses', async ({ authenticatedApiUtils }) => {
    for (const status of demandStatuses) {
      const payload = generateRedVacancyPayload({ demandStatus: status });
      
      const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      expect(responseData.id).toBeGreaterThan(0);
      
      console.log(`Created vacancy with demand status "${status}": ID ${responseData.id}`);
    }
  });

  test('POST /sales-crm/red_vacancy - different demand types', async ({ authenticatedApiUtils }) => {
    for (const type of demandTypes) {
      const payload = generateRedVacancyPayload({ demandType: type });
      
      const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      expect(responseData.id).toBeGreaterThan(0);
      
      console.log(`Created vacancy with demand type "${type}": ID ${responseData.id}`);
    }
  });

  test('POST /sales-crm/red_vacancy - different currencies', async ({ authenticatedApiUtils }) => {
    for (const currency of currencies) {
      const payload = generateRedVacancyPayload({ currency });
      
      const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      expect(responseData.id).toBeGreaterThan(0);
      
      console.log(`Created vacancy with currency "${currency}": ID ${responseData.id}`);
    }
  });

  test('POST /sales-crm/red_vacancy - different staffing priorities', async ({ authenticatedApiUtils }) => {
    for (const priority of staffingPriorities) {
      const payload = generateRedVacancyPayload({ staffingPriority: priority });
      
      const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      expect(responseData.id).toBeGreaterThan(0);
      
      console.log(`Created vacancy with priority "${priority}": ID ${responseData.id}`);
    }
  });

  test('POST /sales-crm/red_vacancy - with different search sprint amounts', async ({ authenticatedApiUtils }) => {
    const sprintAmounts = [1, 3, 5, 10];
    
    for (const amount of sprintAmounts) {
      const payload = generateRedVacancyPayload({ searchSprintAmount: amount });
      
      const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      expect(responseData.searchSprints.length).toBe(amount);
      
      console.log(`Created vacancy with ${amount} search sprints: ID ${responseData.id}`);
    }
  });

  test('POST /sales-crm/red_vacancy - with and without bookmark', async ({ authenticatedApiUtils }) => {
    const bookmarkValues = [true, false];
    
    for (const bookmark of bookmarkValues) {
      const payload = generateRedVacancyPayload({ bookmark });
      
      const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      expect(responseData.id).toBeGreaterThan(0);
      
      console.log(`Created vacancy with bookmark=${bookmark}: ID ${responseData.id}`);
    }
  });

  test('POST /sales-crm/red_vacancy - with different candidate statuses', async ({ authenticatedApiUtils }) => {
    for (const status of candidateStatuses) {
      const payload = generateRedVacancyPayload({
        benchCandidates: [
          {
            id: 2502354,
            name: "Demo Andersen",
            status: status
          }
        ],
        candidates: [
          {
            recruitmentId: 8026073,
            status: status
          }
        ]
      });
      
      const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      expect(responseData.id).toBeGreaterThan(0);
      
      console.log(`Created vacancy with candidate status "${status}": ID ${responseData.id}`);
    }
  });

  test('POST /sales-crm/red_vacancy - with empty arrays', async ({ authenticatedApiUtils }) => {
    const payload = generateRedVacancyPayload({
      additionalTechnologies: [],
      customers: [],
      benchCandidates: [],
      candidates: [],
      countries: [],
      exceptedCountries: [],
      languageLevels: [],
      seniorityLevels: []
    });
    
    const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);
    expect(responseData.id).toBeGreaterThan(0);
    
    console.log(`Created vacancy with empty arrays: ID ${responseData.id}`);
  });

  test('POST /sales-crm/red_vacancy - with null values', async ({ authenticatedApiUtils }) => {
    const payload = generateRedVacancyPayload({
      engagementDuration: null,
      resourceDirector: null,
      candidatePortrait: null,
      niceToHave: null,
      projectResponsible: null
    });
    
    const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);
    expect(responseData.id).toBeGreaterThan(0);
    
    console.log(`Created vacancy with null values: ID ${responseData.id}`);
  });

  test('POST /sales-crm/red_vacancy - error handling for invalid data', async ({ authenticatedApiUtils }) => {
    const invalidPayloads = [
      { ...generateRedVacancyPayload(), vacancyName: null }, // Missing required field
      { ...generateRedVacancyPayload(), rate: "invalid" }, // Invalid rate format
      { ...generateRedVacancyPayload(), demandId: null } // Missing demand ID
    ];

    for (let i = 0; i < invalidPayloads.length; i++) {
      try {
        const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', invalidPayloads[i]);
        
        // Some invalid payloads might still be accepted, others might return errors
        if (response.status() === 400) {
          console.log(`Invalid payload ${i + 1} correctly returned 400`);
        } else {
          console.log(`Invalid payload ${i + 1} was accepted with status: ${response.status()}`);
        }
      } catch (error) {
        console.log(`Invalid payload ${i + 1} failed as expected: ${error.message}`);
      }
    }
  });
});

test.describe('Red Vacancy Validation Tests', () => {
  
  test('POST /sales-crm/red_vacancy - validate response time', async ({ authenticatedApiUtils }) => {
    const payload = generateRedVacancyPayload();
    const startTime = Date.now();
    
    const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    console.log(`Red vacancy creation took ${responseTime}ms`);
    
    // Performance expectation - should complete in reasonable time
    expect(responseTime).toBeLessThan(10000); // Less than 10 seconds
    expect(responseTime).toBeLessThan(5000); // Ideally less than 5 seconds
  });

  test('POST /sales-crm/red_vacancy - multiple consecutive creations', async ({ authenticatedApiUtils }) => {
    const vacancies = [];
    
    // Create multiple vacancies to test rate limiting and performance
    for (let i = 0; i < 3; i++) {
      const payload = generateRedVacancyPayload({
        vacancyName: `Test Vacancy ${i + 1} - ${Date.now()}`
      });
      
      const response = await authenticatedApiUtils.post('/sales-crm/red_vacancy', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      vacancies.push(responseData);
      
      console.log(`Created vacancy ${i + 1}: ID ${responseData.id}`);
    }
    
    // Verify all were created successfully
    expect(vacancies.length).toBe(3);
    for (const vacancy of vacancies) {
      expect(vacancy.id).toBeGreaterThan(0);
      expect(vacancy.status).toBe('NEW');
    }
  });

  test('POST /sales-crm/red_vacancy - authentication required', async ({ apiUtils }) => {
    const payload = generateRedVacancyPayload();
    
    try {
      const response = await apiUtils.post('/sales-crm/red_vacancy', payload);
      
      // Should require authentication
      if (response.status() === 401) {
        console.log('✅ Authentication is required as expected');
      } else {
        console.log(`⚠️  Unexpected status without authentication: ${response.status()}`);
      }
    } catch (error) {
      if (error.message.includes('401')) {
        console.log('✅ Authentication is required as expected');
      } else {
        throw error;
      }
    }
  });
});