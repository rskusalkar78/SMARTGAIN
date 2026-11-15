// SmartGain Frontend - Authentication API Endpoints

import client from '../client';
import {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  RefreshTokenResponse,
} from '../types';

/**
 * Authentication API endpoints
 */
export const authApi = {
  /**
   * Login with email and password
   * @param credentials - User login credentials
   * @returns Authentication response with user data and tokens
   */
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await client.post<any>('/auth/login', credentials);
    return {
      user: response.data?.user || response.user,
      accessToken: response.data?.token || response.token || response.accessToken,
    };
  },

  /**
   * Register a new user account
   * @param data - User registration data
   * @returns Authentication response with user data and tokens
   */
  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await client.post<any>('/auth/register', data);
    return {
      user: response.data?.user || response.user,
      accessToken: response.data?.token || response.token || response.accessToken,
    };
  },

  /**
   * Refresh the access token using the refresh token
   * @returns New access token
   */
  refresh: (): Promise<RefreshTokenResponse> => {
    return client.post<RefreshTokenResponse>('/auth/refresh');
  },

  /**
   * Logout the current user
   * Clears server-side session and invalidates tokens
   */
  logout: (): Promise<void> => {
    return client.post<void>('/auth/logout');
  },

  /**
   * Verify the current JWT access token and retrieve the user's profile
   */
  verify: async (): Promise<User> => {
    const response = await client.get<any>('/auth/verify');
    return response.data?.user || response.user || response;
  },
};
