import { useNavigate } from "react-router-dom";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { routes } from '@/router/routes';

function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate(routes.auth.login);
    };

    return (
        <header className="flex h-16 items-center justify-between border-b px-6">
            <h1 className="text-xl font-bold">OpenReserve</h1>

            <div className="flex items-center gap-4">
                <span>{user?.name}</span>
                <Button
                    variant="outline"
                    onClick={handleLogout}
                >
                    Cerrar sesión
                </Button>
            </div>
        </header>
    );
}

export default Header;