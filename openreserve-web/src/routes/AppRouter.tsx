import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import GuestRoute from '@/components/auth/GuestRoute';

import MainLayout from '@/layouts/MainLayout';

import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/LoginPage';
import DashboardPage from '@/pages/DashboardPage';
import NotFoundPage from '@/pages/NotFoundPage';

import { routes } from '@/router/routes';

function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* PÚBLICAS */}
                <Route path={routes.home} element={<HomePage />} />

                <Route
                    path={routes.auth.login}
                    element={
                        <GuestRoute>
                            <LoginPage />
                        </GuestRoute>
                    } />

                {/* PRIVADAS */}
                <Route
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }>
                    <Route path={routes.dashboard} element={<DashboardPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;