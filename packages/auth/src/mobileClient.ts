import * as AuthSession from 'expo-auth-session';
import * as SecureStore from 'expo-secure-store';

const requireEnv = (key: keyof NodeJS.ProcessEnv) => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
};

const issuer = requireEnv('EXPO_PUBLIC_OIDC_ISSUER');
const clientId = requireEnv('EXPO_PUBLIC_OIDC_CLIENT_ID');
const redirectUri = AuthSession.makeRedirectUri({ useProxy: true });
let accessToken: string | null = null;

export const mobileClient = {
  async signIn() {
    const discovery = await AuthSession.fetchDiscoveryAsync(issuer);
    const result = await AuthSession.startAsync({
      authUrl: `${discovery.authorizationEndpoint}?client_id=${clientId}&response_type=code&redirect_uri=${encodeURIComponent(
        redirectUri,
      )}&scope=openid%20profile%20email%20offline_access`,
      returnUrl: redirectUri,
    });
    // Exchange code on your backend for tokens + store securely
    // Placeholder: store access token
    if ('params' in result && result.type === 'success') {
      accessToken = result.params.access_token ?? null;
      if (accessToken) {
        await SecureStore.setItemAsync('access_token', accessToken);
      }
    }
  },
  async signOut() {
    accessToken = null;
    await SecureStore.deleteItemAsync('access_token');
  },
  async getAccessToken() {
    if (!accessToken) {
      accessToken = await SecureStore.getItemAsync('access_token');
    }
    return accessToken;
  },
  async refreshTokenIfNeeded() {
    // Implement refresh using refresh_token stored in SecureStore via backend
    return Promise.resolve();
  },
  async getUser() {
    return null;
  },
};

export type MobileClient = typeof mobileClient;
