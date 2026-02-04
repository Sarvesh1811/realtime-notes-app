import { useState } from 'react';
import { Collaborator, Permission, Note } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UserPlus, Trash2 } from 'lucide-react';

interface CollaboratorsDialogProps {
  note: Note | null;
  collaborators: Collaborator[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (email: string, permission: Permission) => Promise<void>;
  onRemove: (collaboratorId: string) => Promise<void>;
  onUpdatePermission: (collaboratorId: string, permission: Permission) => Promise<void>;
  isLoading?: boolean;
}

export function CollaboratorsDialog({
  note,
  collaborators,
  open,
  onOpenChange,
  onAdd,
  onRemove,
  onUpdatePermission,
  isLoading,
}: CollaboratorsDialogProps) {
  const [email, setEmail] = useState('');
  const [permission, setPermission] = useState<Permission>(Permission.View);
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleAdd = async () => {
    if (!email.trim()) {
      toast({
        variant: 'destructive',
        title: 'Email required',
        description: 'Please enter an email address.',
      });
      return;
    }

    setIsAdding(true);
    try {
      await onAdd(email.trim(), permission);
      setEmail('');
      setPermission(Permission.View);
      toast({
        title: 'Collaborator added',
        description: `${email} has been added as a collaborator.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Failed to add collaborator',
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    } finally {
      setIsAdding(false);
    }
  };

  const handleRemove = async (collaborator: Collaborator) => {
    try {
      await onRemove(collaborator.id);
      toast({
        title: 'Collaborator removed',
        description: `${collaborator.user?.name || 'User'} has been removed.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Failed to remove collaborator',
        description: 'Please try again.',
      });
    }
  };

  const handlePermissionChange = async (collaboratorId: string, newPermission: Permission) => {
    try {
      await onUpdatePermission(collaboratorId, newPermission);
      toast({
        title: 'Permission updated',
        description: 'Collaborator permission has been updated.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Failed to update permission',
        description: 'Please try again.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Manage Collaborators</DialogTitle>
          <DialogDescription>
            Add or remove collaborators for "{note?.title || 'Untitled Note'}"
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Add collaborator form */}
          <div className="space-y-3">
            <Label>Add collaborator</Label>
            <div className="flex space-x-2">
              <Input
                placeholder="Email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Select 
                value={permission} 
                onValueChange={(v) => setPermission(v as Permission)}
              >
                <SelectTrigger className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={Permission.View}>View</SelectItem>
                  <SelectItem value={Permission.Edit}>Edit</SelectItem>
                  <SelectItem value={Permission.Admin}>Admin</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleAdd} disabled={isAdding}>
                {isAdding ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UserPlus className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Collaborators list */}
          <div className="space-y-3">
            <Label>Current collaborators</Label>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : collaborators.length === 0 ? (
              <p className="py-4 text-center text-sm text-muted-foreground">
                No collaborators yet
              </p>
            ) : (
              <div className="space-y-2">
                {collaborators.map((collaborator) => (
                  <div
                    key={collaborator.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={collaborator.user?.avatarUrl} />
                        <AvatarFallback className="text-xs">
                          {collaborator.user?.name 
                            ? getInitials(collaborator.user.name) 
                            : 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">
                          {collaborator.user?.name || 'Unknown User'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {collaborator.user?.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Select
                        value={collaborator.permission}
                        onValueChange={(v) => 
                          handlePermissionChange(collaborator.id, v as Permission)
                        }
                      >
                        <SelectTrigger className="h-8 w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={Permission.View}>View</SelectItem>
                          <SelectItem value={Permission.Edit}>Edit</SelectItem>
                          <SelectItem value={Permission.Admin}>Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => handleRemove(collaborator)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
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
