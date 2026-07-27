import { NavLink } from 'react-router-dom';

import { routes } from '@/router/routes';

import { Button } from '@/components/ui/button';

import { UserRole } from '@/types/domain/user';

import { useAuth } from '@/features/auth/hooks/useAuth';

const navigation: {
    label: string;
    href: string;
    roles?: UserRole[];
}[] = [
        {
            label: "Dashboard",
            href: routes.dashboard,
        },
        {
            label: "Usuarios",
            href: routes.users.users,
            roles: [UserRole.ADMIN]
        },
        {
            label: "Salas",
            href: routes.rooms.rooms,
            roles: [UserRole.ADMIN]
        },
        {
            label: "Reservas",
            href: routes.reservations.reservations
        },
        {
            label: "Calendario",
            href: routes.reservations.calendar
        }
    ];

function Sidebar() {
    const { user } = useAuth();
    const visibleNavigation = navigation.filter(
        (item) => !user || !item.roles || item.roles.includes(user.role)
    );

    return (
        <aside className="w-64 border-r">
            <nav className="flex flex-col p-4 gap-2">
                {visibleNavigation.map((item) => (
                    <NavLink
                        key={item.href}
                        to={item.href}
                    >
                        {({ isActive }) => (
                            <Button
                                variant={isActive ? "secondary" : "ghost"}
                                className="w-full justify-start"
                            >
                                {item.label}
                            </Button>
                        )}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;