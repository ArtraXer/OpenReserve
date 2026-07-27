import { useState } from 'react';
import { toast } from 'sonner';

import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';
import EmptyState from '@/components/common/EmptyState';
import Section from '@/components/common/Section';

import useUsers from '@/features/user/hooks/useUsers';

import UserTable from '@/features/user/components/UserTable';
import RoleFilter from '@/features/user/components/RoleFilter';
import StatusFilter from '@/features/user/components/StatusFilter';
import EditUserDialog from '@/features/user/components/EditUserDialog';

import type { User, UserRole, UserStatus } from '@/types/domain/user';
import type { UserFormData } from '@/features/user/validators/user.validator';

function UsersPage() {
    const { users, isLoading, updateRole, updateStatus } = useUsers();
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState<UserRole | "ALL">("ALL");
    const [statusFilter, setStatusFilter] = useState<UserStatus | "ALL">("ALL");

    const handleUpdateUser = async (data: UserFormData) => {
        if (!selectedUser) return;

        try {
            if (data.role !== selectedUser.role) {
                await updateRole(selectedUser.id, data.role);
            }

            if (data.status !== selectedUser.status) {
                await updateStatus(selectedUser.id, data.status);
            }

            toast.success('Usuario actualizado correctamente.');
            setSelectedUser(null);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };

    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase());

        const matchesRole = roleFilter === "ALL" || user.role === roleFilter;
        const matchesStatus = statusFilter === "ALL" || user.status === statusFilter;

        return matchesSearch && matchesRole && matchesStatus;
    });

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <PageHeader
                title="Usuarios"
                description="Gestiona los usuarios registrados en el sistema."
            />

            <Section title="Listado de usuarios">
                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <Input
                        type="text"
                        placeholder="Buscar usuario"
                        className='md:max-w-sm'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <div className="flex gap-2">
                        <RoleFilter
                            value={roleFilter}
                            onChange={setRoleFilter}
                        />
                        <StatusFilter
                            value={statusFilter}
                            onChange={setStatusFilter}
                        />
                    </div>

                    <Button
                        variant="outline"
                        onClick={() => {
                            setSearch("");
                            setRoleFilter("ALL");
                            setStatusFilter("ALL");
                        }}
                    >
                        Limpiar filtros
                    </Button>
                </div >

                {filteredUsers.length === 0 ? (
                    <EmptyState
                        title="No hay usuarios"
                        description="No se han encontrado usuarios"
                    />
                ) : (
                    <Card>
                        <CardContent>
                            <UserTable
                                users={filteredUsers}
                                onEditUser={setSelectedUser}
                            />
                        </CardContent>
                    </Card>
                )}
            </Section>

            <EditUserDialog
                user={selectedUser}
                onOpenChange={() => setSelectedUser(null)}
                onSubmit={handleUpdateUser}
            />
        </>
    )
}

export default UsersPage;
