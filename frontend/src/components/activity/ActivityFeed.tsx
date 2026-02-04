import { ActivityLog, ActivityAction } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';
import { 
  FileText, 
  Edit, 
  Trash2, 
  Share2, 
  UserPlus, 
  UserMinus, 
  Shield 
} from 'lucide-react';

interface ActivityFeedProps {
  activities: ActivityLog[];
  isLoading?: boolean;
}

const actionIcons: Record<ActivityAction, React.ComponentType<{ className?: string }>> = {
  [ActivityAction.Create]: FileText,
  [ActivityAction.Update]: Edit,
  [ActivityAction.Delete]: Trash2,
  [ActivityAction.Share]: Share2,
  [ActivityAction.Unshare]: Share2,
  [ActivityAction.AddCollaborator]: UserPlus,
  [ActivityAction.RemoveCollaborator]: UserMinus,
  [ActivityAction.UpdatePermission]: Shield,
};

const actionLabels: Record<ActivityAction, string> = {
  [ActivityAction.Create]: 'created',
  [ActivityAction.Update]: 'updated',
  [ActivityAction.Delete]: 'deleted',
  [ActivityAction.Share]: 'shared',
  [ActivityAction.Unshare]: 'unshared',
  [ActivityAction.AddCollaborator]: 'added a collaborator to',
  [ActivityAction.RemoveCollaborator]: 'removed a collaborator from',
  [ActivityAction.UpdatePermission]: 'changed permissions on',
};

export function ActivityFeed({ activities, isLoading }: ActivityFeedProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-start space-x-3 animate-pulse">
            <div className="h-8 w-8 rounded-full bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-3/4 rounded bg-muted" />
              <div className="h-3 w-1/2 rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        <FileText className="mx-auto h-8 w-8 mb-2 opacity-50" />
        <p className="text-sm">No recent activity</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[400px]">
      <div className="space-y-4 pr-4">
        {activities.map((activity) => {
          const Icon = actionIcons[activity.action] || FileText;
          
          return (
            <div key={activity.id} className="flex items-start space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={activity.user?.avatarUrl} />
                <AvatarFallback className="text-xs">
                  {activity.user?.name ? getInitials(activity.user.name) : 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm">
                  <span className="font-medium">{activity.user?.name || 'Unknown'}</span>{' '}
                  <span className="text-muted-foreground">
                    {actionLabels[activity.action] || activity.action}
                  </span>{' '}
                  {activity.note && (
                    <span className="font-medium">{activity.note.title || 'a note'}</span>
                  )}
                </p>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Icon className="h-3 w-3" />
                  <span>
                    {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
