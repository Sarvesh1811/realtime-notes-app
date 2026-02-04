// User roles for access control
export enum Role {
  Admin = 'admin',
  Editor = 'editor',
  Viewer = 'viewer',
}

// Permission levels for collaborators
export enum Permission {
  View = 'view',
  Edit = 'edit',
  Admin = 'admin',
}

// User interface
export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// Note interface
export interface Note {
  id: string;
  title: string;
  content: string;
  ownerId: string;
  owner?: User;
  isPublic: boolean;
  publicToken?: string;
  createdAt: string;
  updatedAt: string;
  collaborators?: Collaborator[];
}

// Collaborator interface
export interface Collaborator {
  id: string;
  noteId: string;
  userId: string;
  user?: User;
  permission: Permission;
  createdAt: string;
}

// Activity log actions
export enum ActivityAction {
  Create = 'create',
  Update = 'update',
  Delete = 'delete',
  Share = 'share',
  Unshare = 'unshare',
  AddCollaborator = 'add_collaborator',
  RemoveCollaborator = 'remove_collaborator',
  UpdatePermission = 'update_permission',
}

// Activity log interface
export interface ActivityLog {
  id: string;
  userId: string;
  user?: User;
  noteId?: string;
  note?: Note;
  action: ActivityAction;
  details?: Record<string, unknown>;
  createdAt: string;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role?: Role;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Presence types for real-time collaboration
export interface UserPresence {
  id: string;
  name: string;
  avatarUrl?: string;
  color: string;
  cursorPosition?: {
    line: number;
    column: number;
  };
  lastSeen: string;
}

// Search types
export interface SearchParams {
  query: string;
  ownedOnly?: boolean;
  sharedOnly?: boolean;
  sortBy?: 'title' | 'createdAt' | 'updatedAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface SearchResult {
  notes: Note[];
  total: number;
  page: number;
  totalPages: number;
}

// API response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
