import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

import PasswordField from './PasswordField';
import AuthCard from './AuthCard';
import { useLoginForm } from '@/hooks/useLoginForm';
import { useAuth } from '@/hooks/useAuth';
import type { LoginFormData } from '@/validators/auth/login.validator';

function LoginForm() {
    const { form } = useLoginForm();
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (data: LoginFormData) => {
        await login(data);
        navigate("/dashboard");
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
