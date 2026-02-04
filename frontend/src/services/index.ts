// API Services - Connect these to your Node.js backend
export { apiClient, API_BASE_URL } from './apiClient';
export { authService } from './authService';
export { notesService } from './notesService';
export { collaborationService } from './collaborationService';
export { activityService } from './activityService';
export { searchService } from './searchService';
export { adminService } from './adminService';
export { socketService } from './socketService';

/**
 * BACKEND INTEGRATION GUIDE
 * 
 * To connect this frontend to your Node.js backend:
 * 
 * 1. Set the API URL environment variable:
 *    Create a .env file in the project root:
 *    VITE_API_URL=http://your-backend-url.com/api
 *    VITE_SOCKET_URL=http://your-backend-url.com
 * 
 * 2. Expected API endpoints:
 * 
 *    AUTH:
 *    - POST /api/auth/login
 *    - POST /api/auth/register
 *    - POST /api/auth/logout
 *    - POST /api/auth/refresh
 *    - GET  /api/auth/me
 *    - PATCH /api/auth/profile
 *    - POST /api/auth/change-password
 * 
 *    NOTES:
 *    - GET    /api/notes
 *    - GET    /api/notes/:id
 *    - POST   /api/notes
 *    - PATCH  /api/notes/:id
 *    - DELETE /api/notes/:id
 *    - POST   /api/notes/:id/share
 *    - DELETE /api/notes/:id/share
 * 
 *    PUBLIC:
 *    - GET /api/public/notes/:token
 * 
 *    COLLABORATORS:
 *    - GET    /api/notes/:noteId/collaborators
 *    - POST   /api/notes/:noteId/collaborators
 *    - PATCH  /api/notes/:noteId/collaborators/:id
 *    - DELETE /api/notes/:noteId/collaborators/:id
 *    - DELETE /api/notes/:noteId/leave
 * 
 *    ACTIVITY:
 *    - GET /api/activity
 *    - GET /api/activity/recent
 *    - GET /api/notes/:noteId/activity
 * 
 *    SEARCH:
 *    - GET /api/search
 *    - GET /api/search/suggestions
 * 
 *    ADMIN:
 *    - GET    /api/admin/users
 *    - GET    /api/admin/users/:id
 *    - PATCH  /api/admin/users/:id/role
 *    - DELETE /api/admin/users/:id
 *    - GET    /api/admin/stats
 * 
 * 3. WebSocket events (Socket.io):
 *    - join_note, leave_note
 *    - note_update, note_updated
 *    - cursor_move
 *    - presence_update
 */
