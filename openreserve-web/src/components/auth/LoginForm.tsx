import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import PasswordField from "./PasswordField";
import AuthCard from "./AuthCard";


function LoginForm() {
    return (
        <AuthCard
            title="Iniciar sesión"
            description="Accede a tu cuenta de OpenReserve"
        >
            <form className="space-y-4">
                <Input
                    type="email"
                    placeholder="Correo electrónico"
                />

                <PasswordField
                    placeholder="Contraseña"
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
