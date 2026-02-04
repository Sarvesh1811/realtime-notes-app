import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Note, ActivityLog, ActivityAction } from '@/types';
import { NoteCard } from '@/components/notes/NoteCard';
import { SearchBar } from '@/components/notes/SearchBar';
import { ActivityFeed } from '@/components/activity/ActivityFeed';
import { ShareDialog } from '@/components/collaboration/ShareDialog';
import { CollaboratorsDialog } from '@/components/collaboration/CollaboratorsDialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, FileText, Grid, List, Loader2 } from 'lucide-react';

// Mock data for demo
const mockNotes: Note[] = [
  {
    id: '1',
    title: 'Getting Started Guide',
    content: '<p>Welcome to Collaborative Notes! This is your first note. You can edit, share, and collaborate with others in real-time.</p>',
    ownerId: '1',
    isPublic: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    owner: { id: '1', name: 'You', email: 'you@example.com', role: 'editor' as any, createdAt: '', updatedAt: '' },
    collaborators: [],
  },
  {
    id: '2',
    title: 'Project Ideas',
    content: '<p>Ideas for upcoming projects and features to implement...</p>',
    ownerId: '1',
    isPublic: true,
    publicToken: 'abc123',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    owner: { id: '1', name: 'You', email: 'you@example.com', role: 'editor' as any, createdAt: '', updatedAt: '' },
    collaborators: [{ id: '1', noteId: '2', userId: '2', permission: 'edit' as any, createdAt: '' }],
  },
  {
    id: '3',
    title: 'Meeting Notes - Q1 Review',
    content: '<p>Key takeaways from the quarterly review meeting...</p>',
    ownerId: '2',
    isPublic: false,
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
    owner: { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'editor' as any, createdAt: '', updatedAt: '' },
    collaborators: [],
  },
];

const mockActivities: ActivityLog[] = [
  {
    id: '1',
    userId: '1',
    noteId: '1',
    action: ActivityAction.Update,
    createdAt: new Date().toISOString(),
    user: { id: '1', name: 'You', email: 'you@example.com', role: 'editor' as any, createdAt: '', updatedAt: '' },
    note: { id: '1', title: 'Getting Started Guide', content: '', ownerId: '1', isPublic: false, createdAt: '', updatedAt: '' },
  },
  {
    id: '2',
    userId: '2',
    noteId: '2',
    action: ActivityAction.AddCollaborator,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    user: { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'editor' as any, createdAt: '', updatedAt: '' },
    note: { id: '2', title: 'Project Ideas', content: '', ownerId: '1', isPublic: false, createdAt: '', updatedAt: '' },
  },
  {
    id: '3',
    userId: '1',
    noteId: '2',
    action: ActivityAction.Share,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    user: { id: '1', name: 'You', email: 'you@example.com', role: 'editor' as any, createdAt: '', updatedAt: '' },
    note: { id: '2', title: 'Project Ideas', content: '', ownerId: '1', isPublic: false, createdAt: '', updatedAt: '' },
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [notes, setNotes] = useState<Note[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'all' | 'owned' | 'shared'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showCollaboratorsDialog, setShowCollaboratorsDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Load notes and activities
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        // TODO: Replace with actual API calls
        // const [notesData, activitiesData] = await Promise.all([
        //   notesService.getNotes(),
        //   activityService.getRecentActivity(10),
        // ]);
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API
        
        setNotes(mockNotes);
        setActivities(mockActivities);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Failed to load data',
          description: 'Please refresh the page.',
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [toast]);

  // Filter notes
  const filteredNotes = notes.filter((note) => {
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!note.title.toLowerCase().includes(query) && 
          !note.content.toLowerCase().includes(query)) {
        return false;
      }
    }

    // Apply ownership filter
    if (filter === 'owned' && note.ownerId !== user?.id) return false;
    if (filter === 'shared' && note.ownerId === user?.id) return false;

    return true;
  });

  const handleCreateNote = async () => {
    setIsCreating(true);
    try {
      // TODO: Replace with actual API call
      // const newNote = await notesService.createNote({ title: 'Untitled Note' });
      await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API
      
      const newNote: Note = {
        id: String(Date.now()),
        title: 'Untitled Note',
        content: '',
        ownerId: user?.id || '1',
        isPublic: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      navigate(`/notes/${newNote.id}`);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Failed to create note',
        description: 'Please try again.',
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteNote = async () => {
    if (!selectedNote) return;
    
    try {
      // TODO: Replace with actual API call
      // await notesService.deleteNote(selectedNote.id);
      await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API
      
      setNotes(notes.filter(n => n.id !== selectedNote.id));
      toast({
        title: 'Note deleted',
        description: 'The note has been permanently deleted.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Failed to delete note',
        description: 'Please try again.',
      });
    } finally {
      setShowDeleteDialog(false);
      setSelectedNote(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name || 'User'}!
          </p>
        </div>
        <Button onClick={handleCreateNote} disabled={isCreating}>
          {isCreating ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Plus className="mr-2 h-4 w-4" />
          )}
          New Note
        </Button>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Notes Section */}
        <div className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchBar onSearch={setSearchQuery} />
            <div className="flex items-center space-x-2">
              <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="owned">My Notes</TabsTrigger>
                  <TabsTrigger value="shared">Shared</TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="rounded-r-none"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="rounded-l-none"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Notes Grid/List */}
          {isLoading ? (
            <div className={`grid gap-4 ${viewMode === 'grid' ? 'sm:grid-cols-2 lg:grid-cols-2' : ''}`}>
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-5 w-3/4" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-16 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredNotes.length === 0 ? (
            <Card className="py-12">
              <CardContent className="flex flex-col items-center justify-center text-center">
                <FileText className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold">No notes found</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {searchQuery
                    ? 'Try a different search term'
                    : 'Get started by creating your first note'}
                </p>
                {!searchQuery && (
                  <Button onClick={handleCreateNote}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Note
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className={`grid gap-4 ${viewMode === 'grid' ? 'sm:grid-cols-2' : ''}`}>
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  isOwner={note.ownerId === user?.id}
                  onOpen={() => navigate(`/notes/${note.id}`)}
                  onShare={(n) => { setSelectedNote(n); setShowShareDialog(true); }}
                  onDelete={(n) => { setSelectedNote(n); setShowDeleteDialog(true); }}
                  onManageCollaborators={(n) => { setSelectedNote(n); setShowCollaboratorsDialog(true); }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Activity Sidebar */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
            <CardDescription>Latest updates across your notes</CardDescription>
          </CardHeader>
          <CardContent>
            <ActivityFeed activities={activities} isLoading={isLoading} />
          </CardContent>
        </Card>
      </div>

      {/* Dialogs */}
      <ShareDialog
        note={selectedNote}
        open={showShareDialog}
        onOpenChange={setShowShareDialog}
        onGenerateLink={async () => ({ publicUrl: `${window.location.origin}/public/abc123` })}
        onRevokeLink={async () => {}}
      />

      <CollaboratorsDialog
        note={selectedNote}
        collaborators={[]}
        open={showCollaboratorsDialog}
        onOpenChange={setShowCollaboratorsDialog}
        onAdd={async () => {}}
        onRemove={async () => {}}
        onUpdatePermission={async () => {}}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Note</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{selectedNote?.title || 'Untitled Note'}"? 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteNote} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
