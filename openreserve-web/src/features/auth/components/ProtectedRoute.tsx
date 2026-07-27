import { Navigate, Outlet } from 'react-router-dom';

import Loader from '@/components/common/Loader';

import { useAuth } from '@/features/auth/hooks/useAuth';

import { routes } from '@/router/routes';

import { UserRole } from '@/types/domain/user';

interface ProtectedRouteProps {
    allowedRoles?: UserRole[];
}


function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <div className="flex min-h-screen items-center justify-center"> <Loader /> </div>;
    }

    if (!user) {
        return <Navigate to={routes.auth.login} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to={routes.dashboard} replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;