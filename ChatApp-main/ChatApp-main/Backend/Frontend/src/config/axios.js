// import axios from 'axios'

// axios.defaults.withCredentials = true;

// const axiosInstance = axios.create({
//     baseURL: import.meta.env.VITE_API_URL,
//     headers: {
//         "Authorization":`Bearer ${localStorage.getItem('token')}`
//     }
// })
// export default axiosInstance

import axios from "axios";

axios.defaults.withCredentials = true;

let URL = "https://chatapp-ed5k.onrender.com"
const axiosInstance = axios.create({
  baseURL:URL,
});

// Attach token dynamically before each request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
