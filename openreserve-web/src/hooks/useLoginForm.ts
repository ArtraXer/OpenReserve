import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';


import { loginValidator, type LoginFormData } from '@/validators/auth/login.validator';
import { AuthService } from '@/services/auth.service';


export function useLoginForm() {
    const form = useForm<LoginFormData>({
        resolver: zodResolver(loginValidator),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: LoginFormData) => {
        const response = await AuthService.login(data);
        console.log(response);
    };

    return { form, onSubmit };
}
