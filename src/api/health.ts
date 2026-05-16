import { apiClient } from "./client";

export type HealthResponse = {
  status: string;
  service: string;
  env: string;
};

export type ReadinessResponse = {
  status: string;
  checks: Record<string, string>;
};

export async function fetchHealth(): Promise<HealthResponse> {
  const { data } = await apiClient.get<HealthResponse>("/health");
  return data;
}

export async function fetchReadiness(): Promise<ReadinessResponse> {
  const { data } = await apiClient.get<ReadinessResponse>("/health/ready");
  return data;
}
