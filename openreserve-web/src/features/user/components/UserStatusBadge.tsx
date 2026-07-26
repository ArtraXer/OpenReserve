import { Ban, CheckCircle2, CirclePause } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

import { UserStatus, getUserStatusLabel } from '@/types/domain/user';

interface UserStatusBadgeProps {
    status: UserStatus;
}

function UserStatusBadge({ status }: UserStatusBadgeProps) {
    switch (status) {
        case UserStatus.ACTIVE:
            return (
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-950 dark:text-green-300">
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                    {getUserStatusLabel(status)}
                </Badge>
            );
        case UserStatus.DISABLED:
            return (
                <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-300">
                    <CirclePause className="mr-1 h-3 w-3" />
                    {getUserStatusLabel(status)}
                </Badge>
            );

        case UserStatus.BANNED:
            return (
                <Badge className="bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-950 dark:text-red-300">
                    <Ban className="mr-1 h-3 w-3" />
                    {getUserStatusLabel(status)}
                </Badge>
            );
    }
}

export default UserStatusBadge;
