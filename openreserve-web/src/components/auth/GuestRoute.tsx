import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import Loader from "@/components/common/Loader";
import { routes } from '@/router/routes';

interface Props {
    children: ReactNode;
}

function GuestRoute({ children }: Props) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <div className="flex min-h-screen items-center justify-center"> <Loader /> </div>;
    }

    if (user) {
        return <Navigate to={routes.dashboard} replace />;
    }

    return children;
}

export default GuestRoute;