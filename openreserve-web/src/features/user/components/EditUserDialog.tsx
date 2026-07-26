import { UserCog } from 'lucide-react';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

import UserForm from '@/features/user/components/UserForm';

import type { UserFormData } from '@/features/user/validators/user.validator';

import type { User } from '@/types/domain/user';

interface EditUserDialogProps {
    user: User | null;

    onOpenChange: (open: boolean) => void;
    onSubmit: (data: UserFormData) => Promise<void>;
}

function EditUserDialog({ user, onOpenChange, onSubmit }: EditUserDialogProps) {
    const handleSubmit = async (data: UserFormData) => {
        await onSubmit(data);
        onOpenChange(false);
    };

    return (
        <Dialog
            open={user !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onOpenChange(false);
                }
            }}
        >
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader className="border-b pb-4">
                    <DialogTitle className="flex items-center gap-2">
                        <UserCog className="h-5 w-5 text-primary" />
                        Editar usuario
                    </DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                        Modifica el rol y el estado del usuario.
                    </DialogDescription>
                </DialogHeader>
                <UserForm
                    user={user}
                    defaultValues={{
                        role: user?.role,
                        status: user?.status,
                    }}
                    onSubmit={handleSubmit}
                />
            </DialogContent>
        </Dialog>
    );
}

export default EditUserDialog;
