// SmartGain Frontend - Authentication Context
// Manages authentication state and provides auth methods throughout the app

import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { authApi } from '@/api/endpoints/auth';
import { setAccessToken, getAccessToken } from '@/api/client';
import { User, LoginCredentials, RegisterData, SubscriptionPlan, SubscriptionInfo } from '@/api/types';

// ============================================================================
// Types
// ============================================================================

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  // Subscription helpers
  userPlan: SubscriptionPlan;
  isPro: boolean;
  isPremium: boolean;
  subscription: SubscriptionInfo | null;
  updateSubscription: (info: SubscriptionInfo) => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

// ============================================================================
// Context Creation
// ============================================================================

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// ============================================================================
// Auth Provider Component
// ============================================================================

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);

  // ============================================================================
  // Token Refresh Function
  // ============================================================================

  const refreshToken = useCallback(async () => {
    try {
      const response = await authApi.refresh();
      setAccessToken(response.accessToken);
      
      // After refreshing token, we should fetch user data
      // For now, we'll keep the existing user data
      // In a real app, the refresh endpoint might return user data too
    } catch (error) {
      // Refresh failed, clear auth state
      setUser(null);
      setAccessToken(null);
      throw error;
    }
  }, []);

  // ============================================================================
  // Login Function
  // ============================================================================

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      const response = await authApi.login(credentials);
      
      // Store JWT token in memory
      setAccessToken(response.accessToken);
      
      // Clear guest mode from localStorage since we are now logging in
      localStorage.removeItem('smartgain_guest_mode');
      
      // Store user data in state
      setUser(response.user);

      // Extract subscription info if returned by backend
      if ((response.user as any)?.subscription) {
        setSubscription((response.user as any).subscription as SubscriptionInfo);
      }
      
      // Refresh token is stored in httpOnly cookie by the backend
    } catch (error) {
      // Clear any existing auth state on login failure
      setUser(null);
      setAccessToken(null);
      setSubscription(null);
      throw error;
    }
  }, []);

  // ============================================================================
  // Register Function
  // ============================================================================

  const register = useCallback(async (data: RegisterData) => {
    try {
      const response = await authApi.register(data);
      
      // Store JWT token in memory
      setAccessToken(response.accessToken);
      
      // Clear guest mode from localStorage since we are now registering
      localStorage.removeItem('smartgain_guest_mode');
      
      // Store user data in state
      setUser(response.user);

      // New users start on free plan
      setSubscription({
        currentPlan: 'free',
        subscriptionStatus: 'inactive',
        billingCycle: 'monthly',
        autoRenew: false,
      });
      
      // Refresh token is stored in httpOnly cookie by the backend
    } catch (error) {
      // Clear any existing auth state on registration failure
      setUser(null);
      setAccessToken(null);
      setSubscription(null);
      throw error;
    }
  }, []);

  // ============================================================================
  // Logout Function
  // ============================================================================

  const logout = useCallback(async () => {
    try {
      // Call backend logout endpoint to clear httpOnly cookie
      await authApi.logout();
    } catch (error) {
      // Log error but continue with local logout
      if (import.meta.env.DEV) {
        console.error('Logout API call failed:', error);
      }
    } finally {
      // Always clear local auth state and guest mode
      localStorage.removeItem('smartgain_guest_mode');
      setUser(null);
      setAccessToken(null);
      setSubscription(null);
    }
  }, []);

  // ============================================================================
  // Update Subscription (called after successful payment)
  // ============================================================================

  const updateSubscription = useCallback((info: SubscriptionInfo) => {
    setSubscription(info);
  }, []);

  // ============================================================================
  // Handle 401 Unauthorized Events
  // ============================================================================

  useEffect(() => {
    const handleUnauthorized = async () => {
      // Try to refresh the token
      try {
        await refreshToken();
      } catch (error) {
        // Refresh failed, user needs to log in again
        setUser(null);
        setAccessToken(null);
        setSubscription(null);
      }
    };

    // Listen for unauthorized events from API client
    window.addEventListener('auth:unauthorized', handleUnauthorized);

    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, [refreshToken]);

  // ============================================================================
  // Persist Auth State Across Page Refreshes
  // ============================================================================

  useEffect(() => {
    const initializeAuth = async () => {
      setIsLoading(true);
      
      try {
        // Check if we have a token in localStorage
        const token = getAccessToken();
        
        if (token) {
          try {
            // Verify token and fetch the user profile from backend
            const verifiedUser = await authApi.verify();
            setUser(verifiedUser);
            
            // Populate subscription if exists
            if ((verifiedUser as any).subscription) {
              setSubscription((verifiedUser as any).subscription);
            }
          } catch (error) {
            // Token is expired/invalid, clear auth state
            setAccessToken(null);
            setUser(null);
            setSubscription(null);
          }
        } else {
          // No token in memory, try to refresh using httpOnly cookie (fallback)
          try {
            await refreshToken();
          } catch (error) {
            setUser(null);
          }
        }
      } catch (error) {
        if (import.meta.env.DEV) {
          console.error('Auth initialization error:', error);
        }
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, [refreshToken]);

  // ============================================================================
  // Derived Subscription State
  // ============================================================================

  const userPlan: SubscriptionPlan = subscription?.currentPlan || 'free';
  const isPro = userPlan === 'pro' || userPlan === 'premium';
  const isPremium = userPlan === 'premium';

  // ============================================================================
  // Context Value
  // ============================================================================

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    refreshToken,
    // Subscription
    userPlan,
    isPro,
    isPremium,
    subscription,
    updateSubscription,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
