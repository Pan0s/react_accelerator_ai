export type AuthUser = { sub: string; email?: string; name?: string };

export interface AuthClient {
  signIn(): Promise<void>;
  signOut(): Promise<void>;
  getAccessToken(): Promise<string | null>;
  refreshTokenIfNeeded(): Promise<void>;
  getUser(): Promise<AuthUser | null>;
}

let client: AuthClient;
export function setAuthClient(c: AuthClient) {
  client = c;
}
export const signIn = () => client.signIn();
export const signOut = () => client.signOut();
export const getAccessToken = () => client.getAccessToken();
export const refreshTokenIfNeeded = () => client.refreshTokenIfNeeded();
export const getUser = () => client.getUser();
