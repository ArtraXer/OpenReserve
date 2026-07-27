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
        update: (id: string) => `/rooms/${id}`,
        delete: (id: string) => `/rooms/${id}`,
    },

    reservations: {
        getAll: '/reservations',
        create: '/reservations',
        update: (id: string) => `/reservations/${id}`,
        cancel: (id: string) => `/reservations/${id}/cancel`,
        confirm: (id: string) => `/reservations/${id}/confirm`,
    },

    users: {
        getAll: '/users',
        updateRole: (id: string) => `/users/${id}/role`,
        updateStatus: (id: string) => `/users/${id}/status`,
    },

    dashboard: {
        getStats: '/dashboard',
    },
} as const;