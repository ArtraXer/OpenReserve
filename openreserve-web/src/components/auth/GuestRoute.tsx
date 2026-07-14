import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";

interface Props {
    children: ReactNode;
}

function GuestRoute({ children }: Props) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <div>Cargando...</div>;
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default GuestRoute;