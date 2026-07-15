export const endpoints = {
    auth: {
        login: '/auth/login',
        logout: '/auth/logout',
        register: '/auth/register',
        current: '/auth/me',
    },

    rooms: {
        getAll: '/rooms',
        create: '/rooms',
    },

    reservations: {
        list: '/reservations',
    }
} as const;