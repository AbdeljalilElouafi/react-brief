import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    }
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            const status = error.response.status;
            // Handle the required errors: 400, 404, 422, 500
            if (status === 400) {
                console.error('Bad Request: ', error.response.data);
            } else if (status === 404) {
                console.error('Not Found: ', error.response.data);
            } else if (status === 422) {
                console.error('Unprocessable Entity (e.g., Stock insuffisant): ', error.response.data);
            } else if (status === 500) {
                console.error('Internal Server Error: ', error.response.data);
            }
        } else {
            console.error('Network Error: ', error.message);
        }
        return Promise.reject(error);
    }
);

export default api;
