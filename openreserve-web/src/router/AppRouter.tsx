import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import ProtectedRoute from '@/features/auth/components/ProtectedRoute';
import GuestRoute from '@/features/auth/components/GuestRoute';

import MainLayout from '@/layouts/MainLayout';

import LoginPage from '@/features/auth/pages/LoginPage';
import DashboardPage from '@/features/dashboard/pages/DashboardPage';
import NotFoundPage from '@/pages/NotFoundPage';
import RoomsPage from '@/features/rooms/pages/RoomsPage';
import ReservationsPage from '@/features/reservations/pages/ReservationsPage';
import ReservationCalendarPage from '@/features/reservations/pages/ReservationCalendarPage';
import UsersPage from '@/features/user/pages/UsersPage';

import { routes } from '@/router/routes';


function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* PÚBLICAS */}
                <Route index element={<Navigate to={routes.auth.login} replace />} />
                <Route element={<GuestRoute />}>
                    <Route
                        path={routes.auth.login}
                        element={<LoginPage />}
                    />
                </Route>

                {/* PRIVADAS */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<MainLayout />}>
                        <Route
                            path={routes.dashboard}
                            element={<DashboardPage />}
                        />
                    </Route>

                    <Route element={<MainLayout />}>
                        <Route
                            path={routes.users.users}
                            element={<UsersPage />}
                        />
                    </Route>

                    <Route element={<MainLayout />}>
                        <Route
                            path={routes.rooms.rooms}
                            element={<RoomsPage />}
                        />
                    </Route>

                    <Route element={<MainLayout />}>
                        <Route
                            path={routes.reservations.reservations}
                            element={<ReservationsPage />}
                        />
                    </Route>

                    <Route element={<MainLayout />}>
                        <Route
                            path={routes.reservations.calendar}
                            element={<ReservationCalendarPage />}
                        />
                    </Route>
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;