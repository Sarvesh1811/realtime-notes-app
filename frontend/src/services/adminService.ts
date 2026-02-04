import { apiClient } from './apiClient';
import { 
  User, 
  Role, 
  ApiResponse, 
  PaginatedResponse 
} from '@/types';

export interface UpdateUserRoleData {
  role: Role;
}

export const adminService = {
  
  async getUsers(params?: { 
    page?: number; 
    limit?: number;
    search?: string;
    role?: Role;
  }): Promise<PaginatedResponse<User>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.search) queryParams.set('search', params.search);
    if (params?.role) queryParams.set('role', params.role);
    
    const query = queryParams.toString();
    const endpoint = `/admin/users${query ? `?${query}` : ''}`;
    
    return apiClient.get<PaginatedResponse<User>>(endpoint);
  },

  /**
   * Get a single user by ID (Admin only)
   * GET /admin/users/:id
   */
  async getUser(id: string): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(`/admin/users/${id}`);
    return response.data;
  },

  /**
   * Update user role (Admin only)
   * PATCH /admin/users/:id/role
   */
  async updateUserRole(id: string, data: UpdateUserRoleData): Promise<User> {
    const response = await apiClient.patch<ApiResponse<User>>(
      `/admin/users/${id}/role`,
      data
    );
    return response.data;
  },

  /**
   * Delete a user (Admin only)
   * DELETE /admin/users/:id
   */
  async deleteUser(id: string): Promise<void> {
    await apiClient.delete(`/admin/users/${id}`);
  },

  /**
   * Get system statistics (Admin only)
   * GET /admin/stats
   */
  async getStats(): Promise<{
    totalUsers: number;
    totalNotes: number;
    activeUsers: number;
    notesCreatedToday: number;
  }> {
    const response = await apiClient.get<ApiResponse<{
      totalUsers: number;
      totalNotes: number;
      activeUsers: number;
      notesCreatedToday: number;
    }>>('/admin/stats');
    return response.data;
  },
};
