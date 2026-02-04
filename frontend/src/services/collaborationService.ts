import { apiClient } from './apiClient';
import { 
  Collaborator, 
  Permission, 
  ApiResponse 
} from '@/types';

export interface AddCollaboratorData {
  email: string;
  permission: Permission;
}

export interface UpdateCollaboratorData {
  permission: Permission;
}

export const collaborationService = {
  /**
   * Get all collaborators for a note
   * GET /notes/:noteId/collaborators
   */
  async getCollaborators(noteId: string): Promise<Collaborator[]> {
    const response = await apiClient.get<ApiResponse<Collaborator[]>>(
      `/notes/${noteId}/collaborators`
    );
    return response.data;
  },

  /**
   * Add a collaborator to a note
   * POST /notes/:noteId/collaborators
   */
  async addCollaborator(noteId: string, data: AddCollaboratorData): Promise<Collaborator> {
    const response = await apiClient.post<ApiResponse<Collaborator>>(
      `/notes/${noteId}/collaborators`,
      data
    );
    return response.data;
  },

  /**
   * Update collaborator permissions
   * PATCH /notes/:noteId/collaborators/:collaboratorId
   */
  async updateCollaborator(
    noteId: string, 
    collaboratorId: string, 
    data: UpdateCollaboratorData
  ): Promise<Collaborator> {
    const response = await apiClient.patch<ApiResponse<Collaborator>>(
      `/notes/${noteId}/collaborators/${collaboratorId}`,
      data
    );
    return response.data;
  },

  /**
   * Remove a collaborator from a note
   * DELETE /notes/:noteId/collaborators/:collaboratorId
   */
  async removeCollaborator(noteId: string, collaboratorId: string): Promise<void> {
    await apiClient.delete(`/notes/${noteId}/collaborators/${collaboratorId}`);
  },

  /**
   * Leave a shared note (remove self as collaborator)
   * DELETE /notes/:noteId/leave
   */
  async leaveNote(noteId: string): Promise<void> {
    await apiClient.delete(`/notes/${noteId}/leave`);
  },
};
