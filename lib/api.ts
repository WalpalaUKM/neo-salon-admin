import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "",
  withCredentials: true,
});

export interface LoginCredentials {
  email: string;
  password: string;
}

export class ApiError extends Error {
  code?: number;

  constructor(message: string, code?: number) {
    super(message);
    this.name = "ApiError";
    this.code = code;
  }
}

/**
 * Send login credentials to the auth API and return the response data.
 */
export async function login(credentials: LoginCredentials) {
  try {
    const response = await api.post("/api/auth", credentials);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status) {
      const code = error.response.status;
      const data = error.response.data as
        | { massage?: string; message?: string }
        | undefined;
      const serverMessage = data?.massage || data?.message;
      const message = serverMessage
        ? `Error ${code}: ${serverMessage}`
        : `Error ${code}: Something went wrong`;
      throw new ApiError(message, code);
    }
    throw new ApiError("Something went wrong");
  }
}

export default api;
