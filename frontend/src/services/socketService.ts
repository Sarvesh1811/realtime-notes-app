import { UserPresence } from '@/types';

// Socket.io connection configuration
// You'll need to install socket.io-client: npm install socket.io-client

type SocketEventCallback<T = unknown> = (data: T) => void;

interface NoteUpdateEvent {
  noteId: string;
  content: string;
  title: string;
  updatedBy: string;
  timestamp: string;
}

interface PresenceUpdateEvent {
  noteId: string;
  users: UserPresence[];
}

interface CursorMoveEvent {
  noteId: string;
  userId: string;
  position: {
    line: number;
    column: number;
  };
}

/**
 * Socket Service for real-time collaboration
 * 
 * This is a skeleton implementation. To use it:
 * 1. Install socket.io-client: npm install socket.io-client
 * 2. Uncomment the socket.io imports and implementation below
 * 3. Configure your WebSocket server URL
 */
export const socketService = {
  // private socket: Socket | null = null;
  isConnected: false,
  
  /**
   * Connect to WebSocket server
   * Call this after user authentication
   */
  connect(_token: string): void {
    // Uncomment and modify when implementing:
    // import { io, Socket } from 'socket.io-client';
    //
    // const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';
    // 
    // this.socket = io(SOCKET_URL, {
    //   auth: { token },
    //   transports: ['websocket'],
    //   reconnection: true,
    //   reconnectionDelay: 1000,
    //   reconnectionAttempts: 5,
    // });
    //
    // this.socket.on('connect', () => {
    //   this.isConnected = true;
    //   console.log('Socket connected');
    // });
    //
    // this.socket.on('disconnect', () => {
    //   this.isConnected = false;
    //   console.log('Socket disconnected');
    // });
    
    console.log('Socket service: connect() called - implement with socket.io-client');
  },

  /**
   * Disconnect from WebSocket server
   */
  disconnect(): void {
    // if (this.socket) {
    //   this.socket.disconnect();
    //   this.socket = null;
    // }
    this.isConnected = false;
    console.log('Socket service: disconnect() called');
  },

  /**
   * Join a note room for real-time collaboration
   */
  joinNote(noteId: string): void {
    // if (this.socket) {
    //   this.socket.emit('join_note', { noteId });
    // }
    console.log('Socket service: joinNote() called for note:', noteId);
  },

  /**
   * Leave a note room
   */
  leaveNote(noteId: string): void {
    // if (this.socket) {
    //   this.socket.emit('leave_note', { noteId });
    // }
    console.log('Socket service: leaveNote() called for note:', noteId);
  },

  /**
   * Send content update to other collaborators
   */
  sendNoteUpdate(noteId: string, content: string, title: string): void {
    // if (this.socket) {
    //   this.socket.emit('note_update', { noteId, content, title });
    // }
    console.log('Socket service: sendNoteUpdate() called');
  },

  /**
   * Send cursor position update
   */
  sendCursorPosition(noteId: string, position: { line: number; column: number }): void {
    // if (this.socket) {
    //   this.socket.emit('cursor_move', { noteId, position });
    // }
    console.log('Socket service: sendCursorPosition() called');
  },

  /**
   * Listen for note content updates from other users
   */
  onNoteUpdate(callback: SocketEventCallback<NoteUpdateEvent>): void {
    // if (this.socket) {
    //   this.socket.on('note_updated', callback);
    // }
    console.log('Socket service: onNoteUpdate() listener registered');
    // Store callback for later use
    void callback;
  },

  /**
   * Listen for presence updates (users joining/leaving)
   */
  onPresenceUpdate(callback: SocketEventCallback<PresenceUpdateEvent>): void {
    // if (this.socket) {
    //   this.socket.on('presence_update', callback);
    // }
    console.log('Socket service: onPresenceUpdate() listener registered');
    void callback;
  },

  /**
   * Listen for cursor position updates from other users
   */
  onCursorMove(callback: SocketEventCallback<CursorMoveEvent>): void {
    // if (this.socket) {
    //   this.socket.on('cursor_move', callback);
    // }
    console.log('Socket service: onCursorMove() listener registered');
    void callback;
  },

  /**
   * Remove event listener
   */
  off(event: string): void {
    // if (this.socket) {
    //   this.socket.off(event);
    // }
    console.log('Socket service: off() called for event:', event);
  },
};
