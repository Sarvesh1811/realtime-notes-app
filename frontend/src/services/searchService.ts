import { apiClient } from './apiClient';
import { SearchParams, SearchResult } from '@/types';

export const searchService = {
  /**
   * Search notes by title and content
   * GET /search
   */
  async searchNotes(params: SearchParams): Promise<SearchResult> {
    const queryParams = new URLSearchParams();
    
    queryParams.set('query', params.query);
    if (params.ownedOnly) queryParams.set('ownedOnly', 'true');
    if (params.sharedOnly) queryParams.set('sharedOnly', 'true');
    if (params.sortBy) queryParams.set('sortBy', params.sortBy);
    if (params.sortOrder) queryParams.set('sortOrder', params.sortOrder);
    if (params.page) queryParams.set('page', String(params.page));
    if (params.limit) queryParams.set('limit', String(params.limit));
    
    const endpoint = `/search?${queryParams.toString()}`;
    
    return apiClient.get<SearchResult>(endpoint);
  },

  /**
   * Get search suggestions based on partial query
   * GET /search/suggestions
   */
  async getSearchSuggestions(query: string): Promise<string[]> {
    const endpoint = `/search/suggestions?query=${encodeURIComponent(query)}`;
    const response = await apiClient.get<{ data: string[] }>(endpoint);
    return response.data;
  },
};
