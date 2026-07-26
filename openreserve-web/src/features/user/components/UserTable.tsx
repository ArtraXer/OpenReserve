import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

import type { User } from '@/types/domain/user';

import { useAuth } from '@/features/auth/hooks/useAuth';

import UserActions from '@/features/user/components/UserActions';
import UserRoleBadge from '@/features/user/components/UserRoleBadge';
import UserStatusBadge from '@/features/user/components/UserStatusBadge';

interface UserTableProps {
    users: User[];
    onEditUser: (user: User) => void;
}

function UserTable({ users, onEditUser }: UserTableProps) {
    const { isAdmin } = useAuth();

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Estado</TableHead>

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