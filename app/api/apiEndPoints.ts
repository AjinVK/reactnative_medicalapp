
export const BASE_URL = process.env.EXPO_PUBLIC_API_URL

const API_ENDPOINTS = {
    LOGIN: `${BASE_URL}/auth/login`,
    REGISTER: `${BASE_URL}/auth/register`,

    GET_PATIENTS_HISTORY_BY_ID: `${BASE_URL}/patient/history`,
};

export default API_ENDPOINTS;
