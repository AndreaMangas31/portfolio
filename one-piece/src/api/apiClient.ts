import axios, { AxiosRequestConfig } from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "https://api.api-onepiece.com/v2",
  headers: {
    "Content-Type": "application/json",
  },
});

export const isNotFound = (error: unknown) =>
  axios.isAxiosError(error) && error.response?.status === 404;

export const getJson = async <T>(
  url: string,
  config?: AxiosRequestConfig
) => {
  const { data } = await apiClient.get<T>(url, config);
  return data;
};

export const getList = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T[]> => {
  try {
    const data = await getJson<T[]>(url, config);
    return data ?? [];
  } catch (error) {
    if (isNotFound(error)) return [];
    throw error;
  }
};
