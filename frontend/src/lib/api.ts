export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

export type Signer = {
  id: string;
  name: string;
  email: string;
  status: "PENDING" | "COMPLETED";
};

export type Document = {
  id: string;
  title: string;
  status: "DRAFT" | "PENDING" | "COMPLETED" | "CANCELED";
  createdAt: string;
  updatedAt: string;
  canceledAt?: string | null;
  signers: Signer[];
};

export async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const headers = new Headers(options?.headers);
  if (options?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });
  const body = await response.json();
  if (!response.ok)
    throw new Error(body.message ?? "Não foi possível concluir a operação");
  return body as T;
}
