export const env = {
  web: {
    BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    API_URL: process.env.NEXT_PUBLIC_API_URL,
    OIDC_ISSUER: process.env.NEXT_PUBLIC_OIDC_ISSUER,
    OIDC_CLIENT_ID: process.env.NEXT_PUBLIC_OIDC_CLIENT_ID,
  },
  mobile: {
    API_URL: process.env.EXPO_PUBLIC_API_URL,
    OIDC_ISSUER: process.env.EXPO_PUBLIC_OIDC_ISSUER,
    OIDC_CLIENT_ID: process.env.EXPO_PUBLIC_OIDC_CLIENT_ID,
  },
};
