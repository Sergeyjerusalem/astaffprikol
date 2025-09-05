const { test, expect } = require('../../src/fixtures/test.fixture');

test.describe('Authentication Tests', () => {
  test('Successful login with correct format', async ({ apiUtils, config }) => {
    const authData = await apiUtils.login({
      username: config.user.email, // This becomes 'login' field
      password: config.user.password
    });

    // Verify response structure
    expect(authData).toHaveProperty('token-type', 'JWT');
    expect(authData).toHaveProperty('access-token');
    expect(authData['access-token']).toHaveProperty('token');
    expect(authData['access-token']).toHaveProperty('expires');
    expect(authData).toHaveProperty('refresh-token');
    expect(authData).toHaveProperty('user');

    // Verify token is stored
    expect(apiUtils.getAccessToken()).toBe(authData['access-token'].token);
  });

  test('Failed login with invalid credentials', async ({ apiUtils }) => {
    try {
      await apiUtils.login({
        username: 'invalid-user',
        password: 'wrong-password'
      });
      throw new Error('Should have failed');
    } catch (error) {
      expect(error.message).toContain('401');
      expect(error.message).toContain('Unauthorized');
    }
  });

  test('Authenticated API calls work', async ({ authenticatedApiUtils, config }) => {
    // This uses the authenticatedApiUtils fixture which auto-logins
    const response = await authenticatedApiUtils.get('/users');
    await authenticatedApiUtils.validateStatusCode(response, 200);
    
    const users = await authenticatedApiUtils.getJsonResponse(response);
    expect(Array.isArray(users)).toBe(true);
    
    console.log(`Found ${users.length} users`);
  });
});