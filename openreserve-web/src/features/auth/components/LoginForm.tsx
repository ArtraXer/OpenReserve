import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import AuthCard from '@/features/auth/components/AuthCard';
import PasswordField from '@/features/auth/components/PasswordField';

import { useLoginForm } from '@/features/auth/hooks/useLoginForm';
import { useAuth } from '@/features/auth/hooks/useAuth';
import type { LoginFormData } from '@/features/auth/validators/login.validator';
import { routes } from '@/router/routes';


function LoginForm() {
    const { form } = useLoginForm();
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (data: LoginFormData) => {
        try {
            await login(data);
            navigate(routes.dashboard);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };

    return (
        <AuthCard
            title="Iniciar sesión"
            description="Accede a tu cuenta de OpenReserve"
        >
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <Input
                    type="email"
                    placeholder="Correo electrónico"
                    {...form.register("email")}
                />

                <PasswordField
                    placeholder="Contraseña"
                    {...form.register("password")}
                />

                <Button
                    type="submit"
                    className="w-full"
                >
                    Iniciar sesión
                </Button>
            </form>
        </AuthCard>
    );
}

export default LoginForm;
