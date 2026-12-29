import axios, { AxiosRequestConfig } from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "https://api.api-onepiece.com/v2",
  headers: {
    "Content-Type": "application/json",
  },
});

export function requireId(id: string | number | undefined): string | number {
  if (id === undefined || id === "") throw new Error("Missing resource ID.");
  return id;
}

export const getJson = async <T>(
  url: string,
  config?: AxiosRequestConfig<void>
) => {
  try {
    const { data } = await apiClient.get<T>(url, config);
    return data;
  } catch (error) {
    throw error instanceof Error ? error : new Error("Could not load data.");
  }
};

export const getList = async <T>(
  url: string,
  config?: AxiosRequestConfig<void>
): Promise<T[]> => {
  try {
    const data = await getJson<T[]>(url, config);
    return data ?? [];
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return [];
    throw error;
  }
};
