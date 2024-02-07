import axios from 'axios';

import CONFIG from "@/app/constants/constants"

const axiosInstance = axios.create({
  baseURL: CONFIG.APPBASE,
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // const accessToken = JSON.parse(localStorage!.getItem("token"));
    // if (accessToken) {
    //   if (config.headers) config.headers.token = accessToken;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;