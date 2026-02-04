import { apiClient } from './apiClient';
import { 
  ActivityLog, 
  ActivityAction,
  PaginatedResponse 
} from '@/types';

export interface ActivityQueryParams {
  page?: number;
  limit?: number;
  noteId?: string;
  userId?: string;
  action?: ActivityAction;
  startDate?: string;
  endDate?: string;
}

export const activityService = {
  /**
   * Get activity logs with optional filters
   * GET /activity
   */
  async getActivityLogs(params?: ActivityQueryParams): Promise<PaginatedResponse<ActivityLog>> {
    const queryParams = new URLSearchParams();
    
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.noteId) queryParams.set('noteId', params.noteId);
    if (params?.userId) queryParams.set('userId', params.userId);
    if (params?.action) queryParams.set('action', params.action);
    if (params?.startDate) queryParams.set('startDate', params.startDate);
    if (params?.endDate) queryParams.set('endDate', params.endDate);
    
    const query = queryParams.toString();
    const endpoint = `/activity${query ? `?${query}` : ''}`;
    
    return apiClient.get<PaginatedResponse<ActivityLog>>(endpoint);
  },

  /**
   * Get activity logs for a specific note
   * GET /notes/:noteId/activity
   */
  async getNoteActivity(
    noteId: string, 
    params?: { page?: number; limit?: number }
  ): Promise<PaginatedResponse<ActivityLog>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    
    const query = queryParams.toString();
    const endpoint = `/notes/${noteId}/activity${query ? `?${query}` : ''}`;
    
    return apiClient.get<PaginatedResponse<ActivityLog>>(endpoint);
  },

  /**
   * Get recent activity for current user
   * GET /activity/recent
   */
  async getRecentActivity(limit?: number): Promise<ActivityLog[]> {
    const endpoint = `/activity/recent${limit ? `?limit=${limit}` : ''}`;
    const response = await apiClient.get<{ data: ActivityLog[] }>(endpoint);
    return response.data;
  },
};
