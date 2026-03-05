import axios from 'axios';
import { getToken } from '../utils/auth';

const instance = axios.create({
    baseURL: 'http://localhost:8080/',
    withCredentials: true
});

// Attach token automatically
instance.interceptors.request.use(config => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default instance;
