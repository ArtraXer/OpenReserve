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
    },
    home: '/',
    dashboard: '/dashboard',
} as const;