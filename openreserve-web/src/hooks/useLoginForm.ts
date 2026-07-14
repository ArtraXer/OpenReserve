import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { loginValidator, type LoginFormData } from '@/validators/auth/login.validator';

export function useLoginForm() {
    const form = useForm<LoginFormData>({
        resolver: zodResolver(loginValidator),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    return { form };
}
