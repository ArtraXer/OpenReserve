import { Controller } from 'react-hook-form';
import { Loader2, UserCog } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import useUserForm from '@/features/user/hooks/useUserForm';

import type { UserFormData } from '@/features/user/validators/user.validator';

import { UserRole, UserStatus, getUserRoleLabel, getUserStatusLabel, type User } from '@/types/domain/user';
import { useAuth } from '@/features/auth/hooks/useAuth';

interface UserFormProps {
    user: User | null;
    defaultValues?: Partial<UserFormData>;

    submitLabel?: string;

    onSubmit: (data: UserFormData) => Promise<void>;
}

function UserForm({
    user,
    defaultValues,
    submitLabel = 'Guardar cambios',
    onSubmit,
}: UserFormProps) {
    const { form, handleSubmit } = useUserForm(onSubmit, defaultValues);
    const { user: currentUser } = useAuth();

    const isSubmitting = form.formState.isSubmitting;
    const isCurrentUser = user?.id === currentUser?.id;

    return (
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <Card>
                <CardContent className="space-y-6 p-6">
                    <div className="flex items-center gap-2">
                        <UserCog className="h-4 w-4 text-muted-foreground" />
                        <h3 className="font-medium">Información del usuario</h3>
                    </div>

                    <div className="space-y-1">
                        <p className="text-sm font-medium">
                            Nombre completo
                        </p>
                        <p className="rounded-md border bg-muted px-3 py-2 text-sm">
                            {user?.name}
                        </p>
                    </div>

                    <div className="space-y-1">
                        <p className="text-sm font-medium">
                            Email
                        </p>
                        <p className="rounded-md border bg-muted px-3 py-2 text-sm">
                            {user?.email}
                        </p>
                    </div>

                    <Controller
                        name="role"
                        control={form.control}
                        render={({ field }) => (
                            <div className="space-y-2">
                                <p className="text-sm font-medium">
                                    Rol
                                </p>
                                <Select
                                    value={getUserRoleLabel(field.value)}
                                    onValueChange={field.onChange}
                                    disabled={isCurrentUser}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.values(UserRole).map((role) => (
                                            <SelectItem key={role} value={role}>
                                                {getUserRoleLabel(role)}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    />

                    <Controller
                        name="status"
                        control={form.control}
                        render={({ field }) => (
                            <div className="space-y-2">
                                <p className="text-sm font-medium">
                                    Estado
                                </p>
                                <Select
                                    value={getUserStatusLabel(field.value)}
                                    onValueChange={field.onChange}
                                    disabled={isCurrentUser}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.values(UserStatus).map((status) => (
                                            <SelectItem key={status} value={status}>
                                                {getUserStatusLabel(status)}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    />
                </CardContent>
            </Card>

            <DialogFooter>
                <Button
                    type="submit"
                    disabled={isSubmitting || isCurrentUser}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Guardando...
                        </>
                    ) : submitLabel}
                </Button>
            </DialogFooter>
        </form>
    );
}

export default UserForm;