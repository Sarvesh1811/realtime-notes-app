import { UserPresence } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface PresenceIndicatorProps {
  users: UserPresence[];
  maxDisplay?: number;
}

export function PresenceIndicator({ users, maxDisplay = 4 }: PresenceIndicatorProps) {
  const displayUsers = users.slice(0, maxDisplay);
  const remaining = users.length - maxDisplay;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (users.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center -space-x-2">
      {displayUsers.map((user) => (
        <Tooltip key={user.id}>
          <TooltipTrigger asChild>
            <Avatar
              className="h-8 w-8 border-2 border-background ring-2"
              style={{ 
                '--tw-ring-color': user.color,
              } as React.CSSProperties}
            >
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback
                className="text-xs"
                style={{ backgroundColor: user.color, color: 'white' }}
              >
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
          </TooltipTrigger>
          <TooltipContent>
            <p>{user.name}</p>
          </TooltipContent>
        </Tooltip>
      ))}
      {remaining > 0 && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Avatar className="h-8 w-8 border-2 border-background">
              <AvatarFallback className="bg-muted text-xs">
                +{remaining}
              </AvatarFallback>
            </Avatar>
          </TooltipTrigger>
          <TooltipContent>
            <p>{remaining} more collaborator{remaining > 1 ? 's' : ''}</p>
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}
