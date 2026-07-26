export const routes = {
    auth: {
        login: '/login',
        register: '/register',
    },
    rooms: {
        rooms: '/rooms',
    },
    reservations: {
        reservations: '/reservations',
        calendar: '/reservations/calendar',
    },
    dashboard: '/dashboard',
    users: {
        users: '/users',
    },
} as const;