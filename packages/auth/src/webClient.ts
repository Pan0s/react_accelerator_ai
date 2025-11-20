import { UserManager, WebStorageStateStore } from 'oidc-client-ts';

const requireEnv = (key: keyof NodeJS.ProcessEnv) => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
};

const baseUrl = requireEnv('NEXT_PUBLIC_BASE_URL');
const authority = requireEnv('NEXT_PUBLIC_OIDC_ISSUER');
const clientId = requireEnv('NEXT_PUBLIC_OIDC_CLIENT_ID');

const manager = new UserManager({
  authority,
  client_id: clientId,
  redirect_uri: `${baseUrl}/auth/callback`,
  post_logout_redirect_uri: `${baseUrl}/`,
  response_type: 'code',
  scope: 'openid profile email offline_access',
  userStore: new WebStorageStateStore({ store: window.localStorage }),
});

export const webClient = {
  async signIn() {
    await manager.signinRedirect();
  },
  async signOut() {
    await manager.signoutRedirect();
  },
  async getAccessToken() {
    const user = await manager.getUser();
    return user?.access_token ?? null;
  },
  async refreshTokenIfNeeded() {
    await manager.signinSilent().catch((error) => {
      console.debug('Silent sign-in failed', error);
    });
  },
  async getUser() {
    const u = await manager.getUser();
    if (!u) {
      return null;
    }
    const { sub, email, name } = u.profile;
    if (!sub) {
      throw new Error('OIDC profile is missing the subject claim.');
    }
    return { sub, email, name };
  },
};

export type WebClient = typeof webClient;
