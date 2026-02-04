import { Note } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreHorizontal, Share2, Trash2, Users, Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatDistanceToNow } from 'date-fns';

interface NoteCardProps {
  note: Note;
  isOwner: boolean;
  onOpen: (note: Note) => void;
  onShare: (note: Note) => void;
  onDelete: (note: Note) => void;
  onManageCollaborators: (note: Note) => void;
}

export function NoteCard({
  note,
  isOwner,
  onOpen,
  onShare,
  onDelete,
  onManageCollaborators,
}: NoteCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getPreviewContent = (content: string) => {
    // Strip HTML tags and truncate
    const stripped = content.replace(/<[^>]*>/g, '');
    return stripped.length > 120 ? stripped.slice(0, 120) + '...' : stripped;
  };

  return (
    <Card className="group cursor-pointer transition-shadow hover:shadow-md" onClick={() => onOpen(note)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="line-clamp-1 text-lg">{note.title || 'Untitled Note'}</CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {isOwner && (
                <>
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onShare(note); }}>
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onManageCollaborators(note); }}>
                    <Users className="mr-2 h-4 w-4" />
                    Collaborators
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={(e) => { e.stopPropagation(); onDelete(note); }}
                    className="text-destructive"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </>
              )}
              {!isOwner && (
                <DropdownMenuItem disabled>
                  <Users className="mr-2 h-4 w-4" />
                  Shared with you
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {getPreviewContent(note.content) || 'No content yet...'}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-0">
        <div className="flex items-center space-x-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={note.owner?.avatarUrl} />
            <AvatarFallback className="text-xs">
              {note.owner?.name ? getInitials(note.owner.name) : 'U'}
            </AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          {note.isPublic && (
            <Badge variant="secondary" className="text-xs">
              <Globe className="mr-1 h-3 w-3" />
              Public
            </Badge>
          )}
          {note.collaborators && note.collaborators.length > 0 && (
            <Badge variant="outline" className="text-xs">
              <Users className="mr-1 h-3 w-3" />
              {note.collaborators.length}
            </Badge>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
