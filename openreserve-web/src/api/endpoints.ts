export const endpoints = {
    auth: {
        login: '/auth/login',
        logout: '/auth/logout',
        register: '/auth/register',
        current: '/auth/me',
    },

    rooms: {
        list: '/rooms',
        create: '/rooms',
    },

    reservations: {
        list: '/reservations',
    }
} as const;