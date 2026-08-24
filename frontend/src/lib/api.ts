export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export type Signer = {
  id: string;
  name: string;
  email: string;
  status: 'PENDING' | 'COMPLETED';
};

export type Document = {
  id: string;
  title: string;
  status: 'DRAFT' | 'PENDING' | 'COMPLETED';
  createdAt: string;
  updatedAt: string;
  signers: Signer[];
};

export async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options?.headers ?? {}) },
    cache: 'no-store',
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.message ?? 'Não foi possível concluir a operação');
  return body as T;
}
