import { apiClient } from './apiClient';
import { 
  Note, 
  ApiResponse, 
  PaginatedResponse 
} from '@/types';

export interface CreateNoteData {
  title: string;
  content?: string;
}

export interface UpdateNoteData {
  title?: string;
  content?: string;
}

export const notesService = {
  /**
   * Get all notes for current user (owned + shared)
   * GET /notes
   */
  async getNotes(params?: { 
    page?: number; 
    limit?: number; 
    ownedOnly?: boolean 
  }): Promise<PaginatedResponse<Note>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.ownedOnly) queryParams.set('ownedOnly', 'true');
    
    const query = queryParams.toString();
    const endpoint = `/notes${query ? `?${query}` : ''}`;
    
    return apiClient.get<PaginatedResponse<Note>>(endpoint);
  },

  /**
   * Get a single note by ID
   * GET /notes/:id
   */
  async getNote(id: string): Promise<Note> {
    const response = await apiClient.get<ApiResponse<Note>>(`/notes/${id}`);
    return response.data;
  },

  /**
   * Create a new note
   * POST /notes
   */
  async createNote(data: CreateNoteData): Promise<Note> {
    const response = await apiClient.post<ApiResponse<Note>>('/notes', data);
    return response.data;
  },

  /**
   * Update a note
   * PATCH /notes/:id
   */
  async updateNote(id: string, data: UpdateNoteData): Promise<Note> {
    const response = await apiClient.patch<ApiResponse<Note>>(`/notes/${id}`, data);
    return response.data;
  },

  /**
   * Delete a note
   * DELETE /notes/:id
   */
  async deleteNote(id: string): Promise<void> {
    await apiClient.delete(`/notes/${id}`);
  },

  /**
   * Generate public sharing link
   * POST /notes/:id/share
   */
  async generatePublicLink(id: string): Promise<{ publicToken: string; publicUrl: string }> {
    const response = await apiClient.post<ApiResponse<{ publicToken: string; publicUrl: string }>>(
      `/notes/${id}/share`
    );
    return response.data;
  },

  /**
   * Revoke public sharing link
   * DELETE /notes/:id/share
   */
  async revokePublicLink(id: string): Promise<void> {
    await apiClient.delete(`/notes/${id}/share`);
  },

  /**
   * Get note by public token (no auth required)
   * GET /public/notes/:token
   */
  async getPublicNote(token: string): Promise<Note> {
    const response = await apiClient.get<ApiResponse<Note>>(
      `/public/notes/${token}`,
      false
    );
    return response.data;
  },
};
