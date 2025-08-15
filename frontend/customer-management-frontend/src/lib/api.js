// Auto-detect API base URL based on current location
const getApiBaseUrl = () => {
  // If we're in development (localhost:5173), use the default backend
  if (window.location.hostname === 'localhost' && window.location.port === '5173') {
    return 'http://localhost/customer-management-app/backend/api'
  }
  
  // If we're on a different port or host, try to auto-detect
  const protocol = window.location.protocol
  const hostname = window.location.hostname
  const port = window.location.port ? `:${window.location.port}` : ''
  
  // Try common XAMPP paths
  const possiblePaths = [
    '/customer-management-app/backend/api',
    '/backend/api',
    '/api'
  ]
  
  // Return the first path that might work
  return `${protocol}//${hostname}${port}${possiblePaths[0]}`
}

const API_BASE_URL = getApiBaseUrl()

console.log('API Base URL:', API_BASE_URL)

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    try {
      console.log(`Making API request to: ${url}`)
      const response = await fetch(url, config)
      
      // Check if response is JSON
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error(`Expected JSON response but got: ${contentType}`)
      }
      
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}: ${response.statusText}`)
      }

      return data
    } catch (error) {
      console.error('API Error:', error)
      console.error('Request URL:', url)
      console.error('Request options:', config)
      
      // Provide more helpful error messages
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error(`Cannot connect to backend API. Please check if XAMPP is running and the backend is accessible at: ${API_BASE_URL}`)
      }
      
      throw error
    }
  }

  // Test API connection
  async testConnection() {
    try {
      const response = await fetch(`${API_BASE_URL.replace('/api', '')}`)
      const data = await response.json()
      return {
        status: 'success',
        message: 'Backend connection successful',
        data: data
      }
    } catch (error) {
      return {
        status: 'error',
        message: 'Backend connection failed',
        error: error.message,
        url: API_BASE_URL.replace('/api', '')
      }
    }
  }

  // Customer API methods
  async getCustomers() {
    return this.request('/customers')
  }

  async getCustomer(id) {
    return this.request(`/customers/${id}`)
  }

  async createCustomer(customerData) {
    return this.request('/customers', {
      method: 'POST',
      body: JSON.stringify(customerData),
    })
  }

  async updateCustomer(id, customerData) {
    return this.request(`/customers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(customerData),
    })
  }

  async deleteCustomer(id) {
    return this.request(`/customers/${id}`, {
      method: 'DELETE',
    })
  }

  // Customization API methods
  async getCustomizations(customerId = null) {
    const endpoint = customerId ? `/customizations?customer_id=${customerId}` : '/customizations'
    return this.request(endpoint)
  }

  async getCustomization(id) {
    return this.request(`/customizations/${id}`)
  }

  async createCustomization(customizationData) {
    return this.request('/customizations', {
      method: 'POST',
      body: JSON.stringify(customizationData),
    })
  }

  async updateCustomization(id, customizationData) {
    return this.request(`/customizations/${id}`, {
      method: 'PUT',
      body: JSON.stringify(customizationData),
    })
  }

  async deleteCustomization(id) {
    return this.request(`/customizations/${id}`, {
      method: 'DELETE',
    })
  }

  // Order API methods
  async getOrders(customizationId = null) {
    const endpoint = customizationId ? `/orders?customization_id=${customizationId}` : '/orders'
    return this.request(endpoint)
  }

  async getOrder(id) {
    return this.request(`/orders/${id}`)
  }

  async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    })
  }

  async updateOrder(id, orderData) {
    return this.request(`/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(orderData),
    })
  }

  async deleteOrder(id) {
    return this.request(`/orders/${id}`, {
      method: 'DELETE',
    })
  }

  async updateOrderStatuses() {
    return this.request('/update-statuses', {
      method: 'POST',
    })
  }
}

export default new ApiService()

