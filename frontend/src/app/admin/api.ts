import { API_BASE_URL } from '../api/baseUrl';

export type ProjectPayload = {
  title: string; slug: string; summary: string; description: string; imageUrl: string;
  category: string; color: string; publishedLabel: string; client?: string;
  githubUrl?: string; demoUrl?: string; isPublished: boolean; tags: string[];
};

export type BlogPayload = {
  title: string; slug: string; excerpt: string; contentMarkdown: string;
  imageUrl: string; category: string; isPublished: boolean; tags: string[];
};

export type AdminItem = { id: number; title: string; slug: string; category: string; publishedAtUtc: string; imageUrl?: string };

const getToken = () => localStorage.getItem('portfolio_access_token');

const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}), ...options.headers },
  });
  if (!response.ok) throw new Error(response.status === 401 ? 'Sesja wygasła. Zaloguj się ponownie.' : `Błąd serwera (${response.status}).`);
  return response.status === 204 ? (undefined as T) : response.json() as Promise<T>;
}

export const login = async (userNameOrEmail: string, password: string) => {
  const result = await request<{ accessToken: string; refreshToken: string }>('/auth/login', { method: 'POST', body: JSON.stringify({ userNameOrEmail, password }) });
  localStorage.setItem('portfolio_access_token', result.accessToken);
  localStorage.setItem('portfolio_refresh_token', result.refreshToken);
}

export const logout = () => {
  const refreshToken = localStorage.getItem('portfolio_refresh_token');
  if (refreshToken) void request('/auth/logout', { method: 'POST', body: JSON.stringify({ refreshToken }) }).catch(() => undefined);
  localStorage.removeItem('portfolio_access_token');
  localStorage.removeItem('portfolio_refresh_token');
}

export const isAuthenticated = () => Boolean(getToken());
export const getProjects = () => request<AdminItem[]>('/projects');
export const getPosts = () => request<AdminItem[]>('/blog');
export const createProject = (payload: ProjectPayload) => request('/projects', { method: 'POST', body: JSON.stringify(payload) });
export const createPost = (payload: BlogPayload) => request('/blog', { method: 'POST', body: JSON.stringify(payload) });
