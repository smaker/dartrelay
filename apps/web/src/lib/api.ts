import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "",
  timeout: 5_000,
});

export type HealthResponse = {
  service: string;
  status: "operational";
  checkedAt: string;
};

export async function getHealth() {
  const { data } = await api.get<HealthResponse>("/api/health");
  return data;
}
