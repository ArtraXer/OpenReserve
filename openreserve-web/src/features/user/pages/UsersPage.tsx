import { useState } from 'react';
import { toast } from 'sonner';

import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';

import useUsers from '@/features/user/hooks/useUsers';

import UserTable from '@/features/user/components/UserTable';
import RoleFilter from '@/features/user/components/RoleFilter';
import StatusFilter from '@/features/user/components/StatusFilter';
import EditUserDialog from '@/features/user/components/EditUserDialog';

import type { User } from '@/types/domain/user';
import type { UserFormData } from '@/features/user/validators/user.validator';


function UsersPage() {
    const { users, isLoading, updateRole, updateStatus } = useUsers();
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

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

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <PageHeader
                title="Usuarios"
                description="Gestiona los usuarios registrados en el sistema."
            />


            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <Input
                    type="text"
                    placeholder="Buscar usuario"
                    className='md:max-w-sm'
                />

                <div className="flex gap-2">
                    <RoleFilter />
                    <StatusFilter />
                </div>
            </div >



            <Card>
                <CardContent>
                    <UserTable
                        users={users}
                        onEditUser={setSelectedUser}
                    />
                </CardContent>
            </Card >

            <EditUserDialog
                user={selectedUser}
                onOpenChange={() => setSelectedUser(null)}
                onSubmit={handleUpdateUser}
            />
        </>
    )
}

export default UsersPage;
