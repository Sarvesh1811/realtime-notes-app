import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Note } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { FileText, Globe, Calendar, User, ArrowLeft, AlertCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function PublicNotePage() {
  const { token } = useParams<{ token: string }>();
  const [note, setNote] = useState<Note | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadNote = async () => {
      if (!token) {
        setError('Invalid link');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        // TODO: Replace with actual API call
        // const noteData = await notesService.getPublicNote(token);
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Mock data
        const mockNote: Note = {
          id: '1',
          title: 'Shared Document - Project Overview',
          content: `
            <h2>Project Overview</h2>
            <p>This is a publicly shared document that anyone with the link can view.</p>
            
            <h3>Key Features</h3>
            <ul>
              <li>Real-time collaboration</li>
              <li>Role-based access control</li>
              <li>Activity tracking</li>
              <li>Public sharing</li>
            </ul>
            
            <h3>Getting Started</h3>
            <p>To get started with the project, follow these steps:</p>
            <ol>
              <li>Clone the repository</li>
              <li>Install dependencies</li>
              <li>Configure environment variables</li>
              <li>Start the development server</li>
            </ol>
            
            <p>For more information, please contact the document owner.</p>
          `,
          ownerId: '1',
          owner: {
            id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            role: 'editor' as any,
            createdAt: '',
            updatedAt: '',
          },
          isPublic: true,
          publicToken: token,
          createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
          updatedAt: new Date(Date.now() - 86400000).toISOString(),
        };
        
        setNote(mockNote);
      } catch (err) {
        setError('This note is no longer available or the link has expired.');
      } finally {
        setIsLoading(false);
      }
    };

    loadNote();
  }, [token]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container max-w-4xl py-8">
          <Skeleton className="mb-4 h-8 w-48" />
          <Skeleton className="mb-8 h-12 w-3/4" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (error || !note) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
            <CardTitle>Note Not Found</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              {error || 'The note you are looking for does not exist or has been removed.'}
            </p>
            <Button asChild>
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go to Home
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-14 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <FileText className="h-6 w-6 text-primary" />
            <span className="font-bold">Collaborative Notes</span>
          </Link>
          <Badge variant="secondary" className="gap-1">
            <Globe className="h-3 w-3" />
            Public View
          </Badge>
        </div>
      </header>

      {/* Content */}
      <main className="container max-w-4xl py-8">
        {/* Note Header */}
        <div className="mb-8">
          <h1 className="mb-4 text-4xl font-bold">{note.title || 'Untitled Note'}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>By {note.owner?.name || 'Unknown'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>
                Updated {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
              </span>
            </div>
          </div>
        </div>

        {/* Note Content */}
        <Card>
          <CardContent className="prose prose-sm max-w-none pt-6 dark:prose-invert">
            <div 
              dangerouslySetInnerHTML={{ __html: note.content }} 
              className="whitespace-pre-wrap"
            />
          </CardContent>
        </Card>

        {/* Footer CTA */}
        <div className="mt-8 rounded-lg border bg-muted/50 p-6 text-center">
          <h3 className="mb-2 text-lg font-semibold">Want to create your own notes?</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Sign up for free and start collaborating with your team in real-time.
          </p>
          <div className="flex justify-center gap-3">
            <Button variant="outline" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link to="/register">Get started</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
