// SmartGain Frontend - Progress Tracking API Endpoints

import client from '../client';
import {
  WeightLogData,
  WeightLog,
  DateRangeParams,
} from '../types';

/**
 * Progress tracking API endpoints
 */
export const progressApi = {
  /**
   * Log body weight and measurements
   * @param data - Weight log data with optional body measurements
   * @returns Created weight log with ID
   */
  logWeight: async (data: WeightLogData): Promise<WeightLog> => {
    const isGuestMode = localStorage.getItem('smartgain_guest_mode') === 'true';
    if (isGuestMode) {
      // Note: useLogMeasurementMutation handles storage logic in guest mode, but we keep this fallback robust
      const raw = localStorage.getItem('smartgain_weight_logs');
      const logs = raw ? JSON.parse(raw) : [];
      const newLog = {
        id: `guest-weight-${Date.now()}`,
        userId: 'guest',
        ...data,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('smartgain_weight_logs', JSON.stringify([...logs, newLog]));
      return newLog as WeightLog;
    }
    const response = await client.post<any>('/progress/weight', data);
    if (response && response.success && response.data) {
      return response.data;
    }
    return response;
  },

  /**
   * Get weight logs for a specific time range
   * @param params - Optional date range or preset range (7d, 30d, 90d, all)
   * @returns Array of weight logs
   */
  getWeightLogs: async (params?: DateRangeParams): Promise<WeightLog[]> => {
    const isGuestMode = localStorage.getItem('smartgain_guest_mode') === 'true';
    if (isGuestMode) {
      const raw = localStorage.getItem('smartgain_weight_logs');
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? (parsed as WeightLog[]) : [];
      } catch (e) {
        return [];
      }
    }

    const response = await client.get<any>('/progress/weight', {
      params,
    });
    if (response && response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return Array.isArray(response) ? response : [];
  },

  /**
   * Get the latest weight log
   * @returns Most recent weight log
   */
  getLatestWeight: async (): Promise<WeightLog> => {
    const isGuestMode = localStorage.getItem('smartgain_guest_mode') === 'true';
    if (isGuestMode) {
      const logs = await progressApi.getWeightLogs();
      if (logs.length === 0) {
        // Return dummy starting weight for guest if none logged
        const planStr = localStorage.getItem('smartgain_active_plan');
        const startWeight = planStr ? JSON.parse(planStr).userData?.currentWeight : 70;
        return { 
          id: 'guest-start', 
          weight: startWeight, 
          timestamp: new Date().toISOString(),
          createdAt: new Date().toISOString()
        } as WeightLog;
      }
      return logs[logs.length - 1];
    }
    const response = await client.get<any>('/progress/weight/latest');
    if (response && response.success && response.data) {
      return response.data;
    }
    return response;
  },

  /**
   * Delete a specific weight log by ID
   * @param id - Weight log ID
   */
  deleteWeightLog: async (id: string): Promise<void> => {
    const isGuestMode = localStorage.getItem('smartgain_guest_mode') === 'true';
    if (isGuestMode) {
      const raw = localStorage.getItem('smartgain_weight_logs');
      if (raw) {
        try {
          const logs = JSON.parse(raw);
          if (Array.isArray(logs)) {
            const filtered = logs.filter((log: any) => log.id !== id);
            localStorage.setItem('smartgain_weight_logs', JSON.stringify(filtered));
          }
        } catch (e) {
          console.error('Failed to delete weight log in guest mode', e);
        }
      }
      return;
    }
    await client.delete<void>(`/progress/weight/${id}`);
  },
};
