// SmartGain Frontend - Weight Loss API Endpoints
import client from '../client';
import { WeightLossOnboardingData } from '../types';

export const weightLossApi = {
  submitOnboarding: async (data: WeightLossOnboardingData) => {
    const response = await client.post('/weight-loss/onboarding', data);
    return response.data;
  },

  getDashboardSummary: async () => {
    const response = await client.get('/weight-loss/dashboard');
    return response.data;
  },

  getAiAdvice: async (prompt: string) => {
    const response = await client.post('/weight-loss/ai/advice', { prompt });
    return response.data;
  },
};
