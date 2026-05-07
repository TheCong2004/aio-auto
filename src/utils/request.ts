import axios, { AxiosRequestConfig } from "axios";

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:7001/api";

const request = axios.create({
  baseURL,
  timeout: 10000,
});

request.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export type RequestOptions = AxiosRequestConfig;
export { request };
