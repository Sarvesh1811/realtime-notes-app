import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Note, UserPresence, Collaborator, Permission } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { PresenceIndicator } from '@/components/collaboration/PresenceIndicator';
import { ShareDialog } from '@/components/collaboration/ShareDialog';
import { CollaboratorsDialog } from '@/components/collaboration/CollaboratorsDialog';
import { useToast } from '@/hooks/use-toast';
import { 
  ArrowLeft, 
  Save, 
  Share2, 
  Users, 
  Clock,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Mock data for demo
const mockNote: Note = {
  id: '1',
  title: 'Sample Note',
  content: 'Start typing your note here...',
  ownerId: '1',
  isPublic: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const mockPresence: UserPresence[] = [
  { id: '2', name: 'Jane Smith', color: '#3b82f6', lastSeen: new Date().toISOString() },
  { id: '3', name: 'Bob Johnson', color: '#10b981', lastSeen: new Date().toISOString() },
];

type SaveStatus = 'saved' | 'saving' | 'unsaved';

export default function NoteEditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [note, setNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const [presence, setPresence] = useState<UserPresence[]>([]);
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showCollaboratorsDialog, setShowCollaboratorsDialog] = useState(false);
  
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isOwner = note?.ownerId === user?.id;

  // Load note
  useEffect(() => {
    const loadNote = async () => {
      setIsLoading(true);
      try {
        // TODO: Replace with actual API call
        // const noteData = await notesService.getNote(id!);
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API
        
        const noteData = { ...mockNote, id: id! };
        setNote(noteData);
        setTitle(noteData.title);
        setContent(noteData.content);
        setPresence(mockPresence);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Failed to load note',
          description: 'Please try again.',
        });
        navigate('/dashboard');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      loadNote();
    }
  }, [id, navigate, toast]);

  // Auto-save
  const saveNote = useCallback(async () => {
    if (!note) return;
    
    setSaveStatus('saving');
    try {
      // TODO: Replace with actual API call
      // await notesService.updateNote(note.id, { title, content });
      await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API
      
      setSaveStatus('saved');
      setNote(prev => prev ? { 
        ...prev, 
        title, 
        content, 
        updatedAt: new Date().toISOString() 
      } : null);
    } catch (error) {
      setSaveStatus('unsaved');
      toast({
        variant: 'destructive',
        title: 'Failed to save',
        description: 'Your changes could not be saved.',
      });
    }
  }, [note, title, content, toast]);

  // Debounced auto-save
  useEffect(() => {
    if (!note) return;
    
    if (title !== note.title || content !== note.content) {
      setSaveStatus('unsaved');
      
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
      
      autoSaveTimeoutRef.current = setTimeout(() => {
        saveNote();
      }, 1500);
    }

    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [title, content, note, saveNote]);

  const handleGenerateLink = async (noteId: string) => {
    // TODO: Replace with actual API call
    // return await notesService.generatePublicLink(noteId);
    return { publicUrl: `${window.location.origin}/public/abc123` };
  };

  const handleRevokeLink = async (noteId: string) => {
    // TODO: Replace with actual API call
    // await notesService.revokePublicLink(noteId);
  };

  const handleAddCollaborator = async (email: string, permission: Permission) => {
    // TODO: Replace with actual API call
    // await collaborationService.addCollaborator(note!.id, { email, permission });
  };

  const handleRemoveCollaborator = async (collaboratorId: string) => {
    // TODO: Replace with actual API call
    // await collaborationService.removeCollaborator(note!.id, collaboratorId);
  };

  const handleUpdatePermission = async (collaboratorId: string, permission: Permission) => {
    // TODO: Replace with actual API call
    // await collaborationService.updateCollaborator(note!.id, collaboratorId, { permission });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="border-b bg-background/95 backdrop-blur">
          <div className="container flex h-14 items-center justify-between">
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-8 w-48" />
          </div>
        </div>
        <div className="container max-w-4xl py-8">
          <Skeleton className="mb-4 h-12 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Editor Header */}
      <div className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center space-x-2">
              {saveStatus === 'saved' && (
                <Badge variant="secondary" className="gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Saved
                </Badge>
              )}
              {saveStatus === 'saving' && (
                <Badge variant="secondary" className="gap-1">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Saving...
                </Badge>
              )}
              {saveStatus === 'unsaved' && (
                <Badge variant="outline" className="gap-1">
                  <Clock className="h-3 w-3" />
                  Unsaved
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Presence indicators */}
            <PresenceIndicator users={presence} />

            {isOwner && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCollaboratorsDialog(true)}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Collaborators
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowShareDialog(true)}
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </>
            )}

            <Button size="sm" onClick={saveNote} disabled={saveStatus === 'saving'}>
              {saveStatus === 'saving' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Save
            </Button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="container max-w-4xl py-8">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title..."
          className="mb-4 border-0 bg-transparent text-3xl font-bold placeholder:text-muted-foreground/50 focus-visible:ring-0"
        />
        
        <div className="mb-4 flex items-center space-x-4 text-sm text-muted-foreground">
          <span>
            Last updated {note ? formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true }) : ''}
          </span>
          {note?.isPublic && (
            <Badge variant="secondary" className="text-xs">
              Public
            </Badge>
          )}
        </div>

        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing your note..."
          className="min-h-[500px] resize-none border-0 bg-transparent text-lg leading-relaxed placeholder:text-muted-foreground/50 focus-visible:ring-0"
        />
      </div>

      {/* Dialogs */}
      <ShareDialog
        note={note}
        open={showShareDialog}
        onOpenChange={setShowShareDialog}
        onGenerateLink={handleGenerateLink}
        onRevokeLink={handleRevokeLink}
      />

      <CollaboratorsDialog
        note={note}
        collaborators={collaborators}
        open={showCollaboratorsDialog}
        onOpenChange={setShowCollaboratorsDialog}
        onAdd={handleAddCollaborator}
        onRemove={handleRemoveCollaborator}
        onUpdatePermission={handleUpdatePermission}
      />
    </div>
  );
}
