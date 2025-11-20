import type { AppProps } from 'next/app';
import '../styles/globals.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { setAuthClient } from '@acme/auth';
import { webClient } from '@acme/auth/src/webClient';

const qc = new QueryClient();
setAuthClient(webClient);

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <QueryClientProvider client={qc}>
      <Component {...pageProps} />
    </QueryClientProvider>
  );
}
