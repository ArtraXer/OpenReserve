import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '@/features/auth/hooks/useAuth';
import Loader from '@/components/common/Loader';
import { routes } from '@/router/routes';

function ProtectedRoute() {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <div className="flex min-h-screen items-center justify-center"> <Loader /> </div>;
    }

    if (!user) {
        return <Navigate to={routes.auth.login} replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;