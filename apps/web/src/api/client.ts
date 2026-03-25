import { ApiResponse } from '@englishup/shared-types';

const API_BASE = '/api/v1';

class ApiClient {
  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    const token = localStorage.getItem('accessToken');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  private async handleResponse<T>(response: Response, retryFn?: () => Promise<Response>): Promise<ApiResponse<T>> {
    const data = await response.json();

    // If token expired, try refresh then retry
    if (response.status === 401 && data.errorCode === 'AUTH_TOKEN_EXPIRED') {
      const refreshed = await this.refreshToken();
      if (refreshed && retryFn) {
        // Retry with new token
        const retryResponse = await retryFn();
        const retryData = await retryResponse.json();
        if (!retryResponse.ok) throw retryData;
        return retryData;
      }
    }

    if (!response.ok) {
      throw data;
    }

    return data;
  }

  private async refreshToken(): Promise<boolean> {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return false;

    try {
      const response = await fetch(`${API_BASE}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return false;
      }

      const data = await response.json();
      localStorage.setItem('accessToken', data.data.tokens.accessToken);
      localStorage.setItem('refreshToken', data.data.tokens.refreshToken);
      return true;
    } catch {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      return false;
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    const makeFetch = () => fetch(`${API_BASE}${endpoint}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    const response = await makeFetch();
    return this.handleResponse<T>(response, makeFetch);
  }

  async post<T>(endpoint: string, body?: unknown): Promise<ApiResponse<T>> {
    const makeFetch = () => fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
    const response = await makeFetch();
    return this.handleResponse<T>(response, makeFetch);
  }

  async patch<T>(endpoint: string, body?: unknown): Promise<ApiResponse<T>> {
    const makeFetch = () => fetch(`${API_BASE}${endpoint}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
    const response = await makeFetch();
    return this.handleResponse<T>(response, makeFetch);
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    const makeFetch = () => fetch(`${API_BASE}${endpoint}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    const response = await makeFetch();
    return this.handleResponse<T>(response, makeFetch);
  }
}

export const apiClient = new ApiClient();
