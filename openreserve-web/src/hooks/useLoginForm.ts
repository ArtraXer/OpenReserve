import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';


import { loginValidator, type LoginFormData } from '@/validators/auth/login.validator';
import { useAuth } from '@/hooks/useAuth';


export function useLoginForm() {
    const form = useForm<LoginFormData>({
        resolver: zodResolver(loginValidator),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const { login } = useAuth();

    const onSubmit = async (data: LoginFormData) => {
        await login(data);
    };

    return { form, onSubmit };
}
