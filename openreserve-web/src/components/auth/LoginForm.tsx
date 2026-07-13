import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import PasswordField from './PasswordField';
import AuthCard from './AuthCard';
import { useLoginForm } from '@/hooks/useLoginForm';


function LoginForm() {
    const { form, onSubmit } = useLoginForm();

    return (
        <AuthCard
            title="Iniciar sesión"
            description="Accede a tu cuenta de OpenReserve"
        >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
