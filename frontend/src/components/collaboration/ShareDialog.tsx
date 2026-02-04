import { useState } from 'react';
import { Note } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Copy, ExternalLink, Globe, Lock } from 'lucide-react';

interface ShareDialogProps {
  note: Note | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGenerateLink: (noteId: string) => Promise<{ publicUrl: string }>;
  onRevokeLink: (noteId: string) => Promise<void>;
}

export function ShareDialog({
  note,
  open,
  onOpenChange,
  onGenerateLink,
  onRevokeLink,
}: ShareDialogProps) {
  const [isPublic, setIsPublic] = useState(note?.isPublic ?? false);
  const [publicUrl, setPublicUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleTogglePublic = async (checked: boolean) => {
    if (!note) return;
    
    setIsLoading(true);
    try {
      if (checked) {
        const result = await onGenerateLink(note.id);
        setPublicUrl(result.publicUrl);
        setIsPublic(true);
        toast({
          title: 'Public link created',
          description: 'Anyone with the link can now view this note.',
        });
      } else {
        await onRevokeLink(note.id);
        setPublicUrl('');
        setIsPublic(false);
        toast({
          title: 'Public link revoked',
          description: 'The note is now private.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update sharing settings.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    toast({
      title: 'Link copied',
      description: 'The public link has been copied to your clipboard.',
    });
  };

  // Reset state when dialog opens with a new note
  useState(() => {
    if (note) {
      setIsPublic(note.isPublic);
      if (note.isPublic && note.publicToken) {
        setPublicUrl(`${window.location.origin}/public/${note.publicToken}`);
      } else {
        setPublicUrl('');
      }
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Note</DialogTitle>
          <DialogDescription>
            Create a public read-only link for "{note?.title || 'Untitled Note'}"
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {isPublic ? (
                <Globe className="h-5 w-5 text-primary" />
              ) : (
                <Lock className="h-5 w-5 text-muted-foreground" />
              )}
              <div>
                <Label htmlFor="public-toggle" className="text-sm font-medium">
                  Public access
                </Label>
                <p className="text-xs text-muted-foreground">
                  {isPublic 
                    ? 'Anyone with the link can view' 
                    : 'Only collaborators can access'}
                </p>
              </div>
            </div>
            <Switch
              id="public-toggle"
              checked={isPublic}
              onCheckedChange={handleTogglePublic}
              disabled={isLoading}
            />
          </div>

          {isPublic && publicUrl && (
            <div className="space-y-2">
              <Label htmlFor="public-url" className="text-sm font-medium">
                Public link
              </Label>
              <div className="flex space-x-2">
                <Input
                  id="public-url"
                  value={publicUrl}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleCopyLink}
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a href={publicUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
