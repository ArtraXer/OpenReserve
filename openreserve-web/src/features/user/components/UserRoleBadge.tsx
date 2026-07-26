import { ShieldCheck, User } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

import { UserRole, getUserRoleLabel } from '@/types/domain/user';

interface UserRoleBadgeProps {
    role: UserRole;
}

function UserRoleBadge({ role }: UserRoleBadgeProps) {
    switch (role) {
        case UserRole.ADMIN:
            return (
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300">
                    <ShieldCheck className="mr-1 h-3 w-3" />
                    {getUserRoleLabel(role)}
                </Badge>
            );
        case UserRole.USER:
            return (
                <Badge variant="secondary">
                    <User className="mr-1 h-3 w-3" />
                    {getUserRoleLabel(role)}
                </Badge>
            );
    }
}

export default UserRoleBadge;
