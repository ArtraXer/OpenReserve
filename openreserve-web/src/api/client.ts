import axios from 'axios';

const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

client.interceptors.response.use(
    (response) => response,
    (error) => {
        throw new Error(error.response.data.message);
    }
);

export default client;