class ApiUtils {
  constructor(request, apiUrl = '') {
    this.request = request;
    this.apiUrl = apiUrl;
    this.accessToken = null;
  }

  // Updated login method with correct format
  async login(credentials) {
    const payload = {
      login: credentials.username || credentials.email, // Use 'login' field
      password: credentials.password
    };

    const response = await this.post('/api/auth/login', payload, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    
    await this.validateStatusCode(response, 200);
    
    const authData = await this.getJsonResponse(response);
    
    // Store the access token if available
    if (authData['access-token']?.token) {
      this.accessToken = authData['access-token'].token;
    } else if (authData.token) {
      this.accessToken = authData.token;
    }
    
    return authData;
  }

  // Add auth header to requests if token is available
  addAuthHeader(options = {}) {
    if (this.accessToken) {
      return {
        ...options,
        headers: {
          ...options.headers,
          'Authorization': `Bearer ${this.accessToken}`
        }
      };
    }
    return options;
  }

  // Updated HTTP methods to include auth
  async get(endpoint, params = {}, options = {}) {
    const url = `${this.apiUrl}${endpoint}`;
    const finalOptions = this.addAuthHeader(options);
    return this.request.get(url, { params, ...finalOptions });
  }

  async post(endpoint, data = {}, options = {}) {
    const url = `${this.apiUrl}${endpoint}`;
    const finalOptions = this.addAuthHeader(options);
    return this.request.post(url, { data, ...finalOptions });
  }

  async put(endpoint, data = {}, options = {}) {
    const url = `${this.apiUrl}${endpoint}`;
    const finalOptions = this.addAuthHeader(options);
    return this.request.put(url, { data, ...finalOptions });
  }

  async delete(endpoint, options = {}) {
    const url = `${this.apiUrl}${endpoint}`;
    const finalOptions = this.addAuthHeader(options);
    return this.request.delete(url, finalOptions);
  }

  // Utility methods
  async getJsonResponse(response) {
    return response.json();
  }

  async validateStatusCode(response, expectedStatus) {
    if (response.status() !== expectedStatus) {
      const errorText = await response.text().catch(() => 'Cannot read error body');
      throw new Error(`Expected status ${expectedStatus}, got ${response.status()}. Response: ${errorText}`);
    }
  }

  // Token management
  getAccessToken() {
    return this.accessToken;
  }

  clearAuth() {
    this.accessToken = null;
  }
}

module.exports = ApiUtils;