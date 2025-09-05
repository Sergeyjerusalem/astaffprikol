const { test, expect } = require('../../src/fixtures/test.fixture');
const { generateTestPayload, candidateTypes, skillStatuses } = require('../../src/data/candidate-test-data');

test.describe('Candidates Flowtabs API Tests', () => {
  
  test('POST /candidates/flowtabs/all - basic successful request', async ({ authenticatedApiUtils }) => {
    const payload = generateTestPayload();

    const response = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=0&size=7&lang=en', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);

    // Validate main response structure
    expect(responseData).toHaveProperty('content');
    expect(responseData).toHaveProperty('pageable');
    expect(responseData).toHaveProperty('totalElements');
    expect(responseData).toHaveProperty('totalPages');
    expect(responseData).toHaveProperty('last');
    expect(responseData).toHaveProperty('size');
    expect(responseData).toHaveProperty('number');
    expect(responseData).toHaveProperty('numberOfElements');
    expect(responseData).toHaveProperty('first');
    expect(responseData).toHaveProperty('empty');
    
    expect(Array.isArray(responseData.content)).toBe(true);
    expect(responseData.size).toBe(7);
    expect(responseData.number).toBe(0);
    expect(responseData.first).toBe(true);
    expect(responseData.empty).toBe(false);

    // Validate pageable structure
    expect(responseData.pageable).toHaveProperty('sort');
    expect(responseData.pageable.sort).toHaveProperty('empty');
    expect(responseData.pageable.sort).toHaveProperty('sorted');
    expect(responseData.pageable.sort).toHaveProperty('unsorted');
    expect(responseData.pageable).toHaveProperty('offset');
    expect(responseData.pageable).toHaveProperty('pageNumber');
    expect(responseData.pageable).toHaveProperty('pageSize');
    expect(responseData.pageable).toHaveProperty('paged');
    expect(responseData.pageable).toHaveProperty('unpaged');
  });

  test('POST /candidates/flowtabs/all - validate content structure', async ({ authenticatedApiUtils }) => {
    const payload = generateTestPayload();
    
    const response = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=0&size=5&lang=en', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);

    // Validate each content item structure
    for (const contentItem of responseData.content) {
      expect(contentItem).toHaveProperty('typeId');
      expect(contentItem).toHaveProperty('typeName');
      expect(contentItem).toHaveProperty('count');
      expect(contentItem).toHaveProperty('candidatesList');
      
      expect(typeof contentItem.typeId).toBe('number');
      expect(typeof contentItem.typeName).toBe('string');
      expect(typeof contentItem.count).toBe('number');
      expect(Array.isArray(contentItem.candidatesList)).toBe(true);

      // Validate that typeName is one of the expected values
      expect(candidateTypes).toContain(contentItem.typeName);

      // Validate candidates in the list
      for (const candidate of contentItem.candidatesList) {
        expect(candidate).toHaveProperty('candidateId');
        expect(candidate).toHaveProperty('saleId');
        expect(candidate).toHaveProperty('firstName');
        expect(candidate).toHaveProperty('lastName');
        expect(candidate).toHaveProperty('skills');
        expect(candidate).toHaveProperty('cityName');
        expect(candidate).toHaveProperty('countryName');
        expect(candidate).toHaveProperty('date');
        expect(candidate).toHaveProperty('slaDto');
        expect(candidate).toHaveProperty('interviewDate');
        expect(candidate).toHaveProperty('interviewStatus');
        expect(candidate).toHaveProperty('favorites');
        expect(candidate).toHaveProperty('isRef');

        expect(typeof candidate.candidateId).toBe('number');
        expect(typeof candidate.saleId).toBe('number');
        expect(typeof candidate.firstName).toBe('string');
        expect(typeof candidate.lastName).toBe('string');
        expect(Array.isArray(candidate.skills)).toBe(true);
        expect(typeof candidate.favorites).toBe('boolean');
        expect(typeof candidate.isRef).toBe('boolean');

        // Validate skills structure
        for (const skill of candidate.skills) {
          expect(skill).toHaveProperty('name');
          expect(skill).toHaveProperty('status');
          expect(typeof skill.name).toBe('string');
          expect(skillStatuses).toContain(skill.status);
        }
      }
    }
  });

  test('POST /candidates/flowtabs/all - validate pagination consistency', async ({ authenticatedApiUtils }) => {
    const payload = generateTestPayload();
    
    const response = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=0&size=7&lang=en', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);

    // Validate pagination consistency
    expect(responseData.numberOfElements).toBeLessThanOrEqual(responseData.size);
    expect(responseData.totalPages).toBe(Math.ceil(responseData.totalElements / responseData.size));
    
    if (responseData.totalElements > 0) {
      expect(responseData.totalPages).toBeGreaterThan(0);
    }

    // Count total candidates across all content items
    let totalCandidatesInContent = 0;
    for (const contentItem of responseData.content) {
      totalCandidatesInContent += contentItem.candidatesList.length;
    }

    expect(totalCandidatesInContent).toBe(responseData.numberOfElements);
  });

  test('POST /candidates/flowtabs/all - different page sizes', async ({ authenticatedApiUtils }) => {
    const pageSizes = [5, 10, 15, 20];
    
    for (const size of pageSizes) {
      const payload = generateTestPayload();
      const response = await authenticatedApiUtils.post(`/candidates/flowtabs/all?page=0&size=${size}&lang=en`, payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      
      expect(responseData.size).toBe(size);
      expect(responseData.numberOfElements).toBeLessThanOrEqual(size);
      
      console.log(`Page size ${size}: returned ${responseData.numberOfElements} candidates`);
    }
  });

  test('POST /candidates/flowtabs/all - navigate through pages', async ({ authenticatedApiUtils }) => {
    const payload = generateTestPayload();
    
    // Get first page
    const firstPageResponse = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=0&size=5&lang=en', payload);
    const firstPageData = await authenticatedApiUtils.getJsonResponse(firstPageResponse);
    
    if (firstPageData.totalPages > 1) {
      // Get second page if available
      const secondPageResponse = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=1&size=5&lang=en', payload);
      const secondPageData = await authenticatedApiUtils.getJsonResponse(secondPageResponse);
      
      expect(secondPageData.number).toBe(1);
      expect(secondPageData.first).toBe(false);
      
      // Pages should have different content
      const firstPageIds = getAllCandidateIds(firstPageData);
      const secondPageIds = getAllCandidateIds(secondPageData);
      
      // Ensure no overlap between pages (assuming unique candidate IDs)
      const overlap = firstPageIds.filter(id => secondPageIds.includes(id));
      expect(overlap.length).toBe(0);
    }
  });

  test('POST /candidates/flowtabs/all - filter by candidate type', async ({ authenticatedApiUtils }) => {
    const testTypes = ["New", "Message sent", "Picked up from Reserve"];
    
    for (const candidateType of testTypes) {
      const payload = generateTestPayload({ candidateType });
      
      const response = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=0&size=10&lang=en', payload);
      await authenticatedApiUtils.validateStatusCode(response, 200);
      
      const responseData = await authenticatedApiUtils.getJsonResponse(response);
      
      // The filtered response should contain the requested candidate type
      const hasRequestedType = responseData.content.some(item => item.typeName === candidateType);
      expect(hasRequestedType).toBe(true);
      
      console.log(`Filter "${candidateType}" returned ${responseData.content.length} flowtab items`);
    }
  });

  test('POST /candidates/flowtabs/all - with favorites filter', async ({ authenticatedApiUtils }) => {
    const payload = generateTestPayload({ isFavorites: true });
    
    const response = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=0&size=10&lang=en', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);
    
    // If there are favorites, they should have favorites: true
    for (const contentItem of responseData.content) {
      for (const candidate of contentItem.candidatesList) {
        expect(candidate.favorites).toBe(true);
      }
    }
  });

  test('POST /candidates/flowtabs/all - data consistency checks', async ({ authenticatedApiUtils }) => {
    const payload = generateTestPayload();
    
    const response = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=0&size=10&lang=en', payload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);

    // Check that count matches candidatesList length for each content item
    for (const contentItem of responseData.content) {
      expect(contentItem.count).toBeGreaterThanOrEqual(contentItem.candidatesList.length);
    }

    // Check date format (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    for (const contentItem of responseData.content) {
      for (const candidate of contentItem.candidatesList) {
        if (candidate.date) {
          expect(candidate.date).toMatch(dateRegex);
        }
      }
    }
  });

  test('POST /candidates/flowtabs/all - empty filters return all candidates', async ({ authenticatedApiUtils }) => {
    const emptyPayload = {
      isFavorites: null,
      vacancyId: null,
      skillId: null,
      skillLevelIdFrom: null,
      skillLevelIdTo: null,
      candidateType: null,
      slaExpiration: null
    };
    
    const response = await authenticatedApiUtils.post('/candidates/flowtabs/all?page=0&size=5&lang=en', emptyPayload);
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const responseData = await authenticatedApiUtils.getJsonResponse(response);
    expect(responseData.totalElements).toBeGreaterThan(0);
  });
});

// Helper function to get all candidate IDs from response
function getAllCandidateIds(responseData) {
  const candidateIds = [];
  for (const contentItem of responseData.content) {
    for (const candidate of contentItem.candidatesList) {
      candidateIds.push(candidate.candidateId);
    }
  }
  return candidateIds;
}