import { Pencil, MoreHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

import { type User } from '@/types/domain/user';


interface UserActionsProps {
    user: User;

    onEditUser: (user: User) => void;
}

function UserActions({ user, onEditUser }: UserActionsProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <Button
                    size="icon"
                    variant="ghost"
                >
                    <MoreHorizontal className="w-4 h-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem className="cursor-pointer focus:bg-orange-400" onClick={() => onEditUser(user)}>
                    <Pencil className="w-4 h-4" />
                    Editar usuario
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export default UserActions;
