import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import { type UserFormData, userValidator } from '@/features/user/validators/user.validator';


function useUserForm(
    onSubmit: (data: UserFormData) => Promise<void>,
    defaultValues?: Partial<UserFormData>,
) {
    const form = useForm<UserFormData>({
        resolver: zodResolver(userValidator),
        defaultValues: {
            role: defaultValues?.role,
            status: defaultValues?.status,
        },
    });

    useEffect(() => {
        if (defaultValues) {
            form.reset(defaultValues);
        }
    }, [defaultValues, form]);

    const handleSubmit = async (data: UserFormData) => {
        await onSubmit(data);
    };

    return {
        form,
        handleSubmit,
    };
}

export default useUserForm;