import axios from 'axios';

const AUTH_URL = 'http://localhost:8081/auth';
const SYSTEM_1_URL = 'http://localhost:8082/api/v1';
const SYSTEM_2_URL = 'http://localhost:8083/api/v1';

export const loginUser = async (credentials) => {
    return await axios.post(`${AUTH_URL}/login`, credentials);
};

export const submitTransaction = async (payload, token) => {
    return await axios.post(`${SYSTEM_1_URL}/transactions`, payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
};

export const fetchCardState = async (cardNumber, token) => {
    return await axios.get(`${SYSTEM_2_URL}/cards/${cardNumber}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
};