import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { RotateCcw, Filter, Search, Shield, Activity } from 'lucide-react';

import useDebounce from '@/hooks/useDebounce';

import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';
import EmptyState from '@/components/common/EmptyState';
import Section from '@/components/common/Section';
import Pagination from '@/components/common/Pagination';

import useUsers from '@/features/user/hooks/useUsers';

import UserTable from '@/features/user/components/UserTable';
import RoleFilter from '@/features/user/components/RoleFilter';
import StatusFilter from '@/features/user/components/StatusFilter';
import EditUserDialog from '@/features/user/components/EditUserDialog';

import type { User } from '@/types/domain/user';
import type { UserFormData } from '@/features/user/validators/user.validator';

import type { UserFilters } from '@/features/user/types/user-filters';

function UsersPage() {
    const { users, pagination, isInitialLoading, filters, setFilters, updateRole, updateStatus } = useUsers();
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [search, setSearch] = useState(filters.name ?? "");

    const debouncedSearch = useDebounce(search);

    const handleSort = (sortBy: NonNullable<UserFilters['sortBy']>) => {
        setFilters(prev => ({
            ...prev,
            page: 1,
            sortBy,
            order: prev.sortBy === sortBy && prev.order === 'asc' ? 'desc' : 'asc',
        }));
    };

    useEffect(() => {
        setFilters(prev => ({
            ...prev,
            name: debouncedSearch || undefined,
            page: 1,
        }));
    }, [debouncedSearch, setFilters]);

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

    if (isInitialLoading) {
        return <Loader />;
    }

    return (
        <>
            <PageHeader
                title="Usuarios"
                description="Gestiona los usuarios registrados en el sistema."
            />

            <Section title="Listado de usuarios">
                <Card className="mb-4 border-muted/60 shadow-xs">
                    <CardContent className="p-3 px-4 space-y-2.5">
                        <div className="flex items-center justify-between border-b pb-1.5">
                            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <Filter className="h-4 w-4 text-primary" />
                                <span>Filtros de búsqueda</span>
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs px-2.5"
                                onClick={() => {
                                    setSearch("");
                                    setFilters({
                                        page: 1,
                                        name: undefined,
                                        role: undefined,
                                        status: undefined,
                                    });
                                }}
                            >
                                <RotateCcw className="mr-1.5 h-3 w-3" />
                                Limpiar
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Search className="h-3.5 w-3.5" /> Búsqueda
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Buscar usuario o email..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>

                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Shield className="h-3.5 w-3.5" /> Rol
                                </label>
                                <RoleFilter
                                    value={filters.role ?? "ALL"}
                                    onChange={(role) =>
                                        setFilters(prev => ({
                                            ...prev,
                                            page: 1,
                                            role: role === "ALL" ? undefined : role,
                                        }))
                                    }
                                />
                            </div>

                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Activity className="h-3.5 w-3.5" /> Estado
                                </label>
                                <StatusFilter
                                    value={filters.status ?? "ALL"}
                                    onChange={(status) =>
                                        setFilters(prev => ({
                                            ...prev,
                                            page: 1,
                                            status: status === "ALL" ? undefined : status,
                                        }))
                                    }
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {users.length === 0 ? (
                    <EmptyState
                        title="No hay usuarios"
                        description="No se han encontrado usuarios"
                    />
                ) : (
                    <>
                        <Card>
                            <CardContent className="p-0">
                                <UserTable
                                    users={users}
                                    filters={filters}
                                    onSort={handleSort}
                                    onEditUser={setSelectedUser}
                                />
                            </CardContent>
                        </Card>
                        {pagination && (
                            <Pagination
                                page={pagination.page}
                                totalPages={pagination.totalPages}
                                onPageChange={(page) =>
                                    setFilters(prev => ({
                                        ...prev,
                                        page,
                                    }))
                                }
                            />
                        )}
                    </>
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
