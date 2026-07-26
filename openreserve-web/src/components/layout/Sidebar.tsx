import { NavLink } from 'react-router-dom';

import { routes } from '@/router/routes';
import { Button } from '@/components/ui/button';

const navigation = [
    {
        label: "Dashboard",
        href: routes.dashboard
    },
    {
        label: "Usuarios",
        href: routes.users.users
    },
    {
        label: "Salas",
        href: routes.rooms.rooms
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
    return (
        <aside className="w-64 border-r">
            <nav className="flex flex-col p-4 gap-2">
                {navigation.map((item) => (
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