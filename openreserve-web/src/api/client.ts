import axios from 'axios';

const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

/*apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        throw error;
    }
);*/

export default client;