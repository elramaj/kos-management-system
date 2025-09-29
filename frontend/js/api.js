const API_BASE_URL = 'http://localhost:3000/api';

// Simple fetch wrapper dengan error handling
async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        ...options
    };

    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }

    try {
        console.log('API Request:', url, config);
        
        const response = await fetch(url, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || `HTTP error! status: ${response.status}`);
        }
        
        return data;
    } catch (error) {
        console.error('API Request failed:', error);
        throw error;
    }
}

// Auth API functions
const ApiService = {
    async login(username, password) {
        return apiRequest('/auth/login', {
            method: 'POST',
            body: { username, password }
        });
    },

    async register(username, password, role) {
        return apiRequest('/auth/register', {
            method: 'POST',
            body: { username, password, role }
        });
    },

    async getRooms() {
        return apiRequest('/rooms');
    },

    async createRoom(roomData) {
        return apiRequest('/rooms', {
            method: 'POST',
            body: roomData
        });
    },

    async updateRoomStatus(roomId, status) {
        return apiRequest(`/rooms/${roomId}/status`, {
            method: 'PUT',
            body: { status }
        });
    },

    async deleteRoom(roomId) {
        return apiRequest(`/rooms/${roomId}`, {
            method: 'DELETE'
        });
    },

    // TENANTS ENDPOINTS
    async getTenants() {
        return apiRequest('/tenants');
    },

    async createTenant(tenantData) {
        return apiRequest('/tenants', {
            method: 'POST',
            body: tenantData
        });
    },

    async updateTenant(tenantId, tenantData) {
        return apiRequest(`/tenants/${tenantId}`, {
            method: 'PUT',
            body: tenantData
        });
    },

    async deleteTenant(tenantId) {
        return apiRequest(`/tenants/${tenantId}`, {
            method: 'DELETE'
        });
    },

    // PAYMENTS ENDPOINTS
    async getPayments() {
        return apiRequest('/payments');
    },

    async createPayment(paymentData) {
        return apiRequest('/payments', {
            method: 'POST',
            body: paymentData
        });
    },

    async updatePaymentStatus(paymentId, status) {
        return apiRequest(`/payments/${paymentId}/status`, {
            method: 'PUT',
            body: { status }
        });
    }
};