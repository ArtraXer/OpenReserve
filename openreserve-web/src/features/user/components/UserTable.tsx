import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

import type { User } from '@/types/domain/user';
import type { UserFilters } from '@/features/user/types/user-filters';

import { useAuth } from '@/features/auth/hooks/useAuth';

import UserActions from '@/features/user/components/UserActions';
import UserRoleBadge from '@/features/user/components/UserRoleBadge';
import UserStatusBadge from '@/features/user/components/UserStatusBadge';

interface UserTableProps {
    users: User[];
    filters?: UserFilters;
    onSort?: (field: NonNullable<UserFilters['sortBy']>) => void;
    onEditUser: (user: User) => void;
}

function UserTable({ users, filters, onSort, onEditUser }: UserTableProps) {
    const { isAdmin } = useAuth();

    const renderSortIcon = (field: NonNullable<UserFilters['sortBy']>) => {
        if (filters?.sortBy !== field) {
            return <ArrowUpDown className="ml-1.5 h-3.5 w-3.5 text-muted-foreground/70" />;
        }
        return filters.order === 'asc' ? (
            <ArrowUp className="ml-1.5 h-3.5 w-3.5 text-primary" />
        ) : (
            <ArrowDown className="ml-1.5 h-3.5 w-3.5 text-primary" />
        );
    };

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('name')}
                        >
                            Usuario
                            {renderSortIcon('name')}
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('email')}
                        >
                            Email
                            {renderSortIcon('email')}
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('role')}
                        >
                            Rol
                            {renderSortIcon('role')}
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('status')}
                        >
                            Estado
                            {renderSortIcon('status')}
                        </Button>
                    </TableHead>

                    {isAdmin && (
                        <TableHead className="w-[60px]">Acciones</TableHead>
                    )}
                </TableRow>
            </TableHeader>
            <TableBody>
                {users.map((user) => (
                    <TableRow key={user.id}>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Avatar className="h-9 w-9">
                                    <AvatarFallback>
                                        {user.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .slice(0, 2)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">{user.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        ID:{user.id.slice(0, 8)}
                                    </p>
                                </div>
                            </div>
                        </TableCell>

                        <TableCell>
                            {user.email}
                        </TableCell>

                        <TableCell>
                            <UserRoleBadge role={user.role} />
                        </TableCell>

                        <TableCell>
                            <UserStatusBadge status={user.status} />
                        </TableCell>

                        <TableCell>
                            {isAdmin && (
                                <UserActions
                                    user={user}
                                    onEditUser={onEditUser}
                                />
                            )}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default UserTable;