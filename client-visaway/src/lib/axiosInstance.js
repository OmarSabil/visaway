// import dotenv from 'dotenv';
// dotenv.config();

import axios from "axios";

const dataBaseUrl = import.meta.env.VITE_DATABASE_URL
console.log(dataBaseUrl)
const axiosInstance = axios.create({
    baseURL: dataBaseUrl,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    }
})
export default axiosInstance;