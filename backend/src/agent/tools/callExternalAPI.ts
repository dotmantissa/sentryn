import axios from "axios";

export async function callExternalAPI<T = unknown>(url: string, payload: Record<string, unknown>) {
  const response = await axios.post<T>(url, payload, {
    timeout: 15_000
  });
  return response.data;
}

