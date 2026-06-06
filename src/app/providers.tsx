'use client';

import * as React from 'react';
import {
    RainbowKitProvider,
    lightTheme,
} from '@rainbow-me/rainbowkit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { config } from '../utils/config';

// Global QueryClient config:
// - staleTime 30s: don't refetch within 30 seconds of a successful fetch
// - refetchOnWindowFocus false: HUGE win — by default tanstack refetches ALL
//   queries when the browser tab comes back into focus, causing RPC spam
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            gcTime: 300_000,
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            retry: 1,
        },
    },
});

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <RainbowKitProvider theme={lightTheme({
                    accentColor: '#26A17B',
                    accentColorForeground: 'white',
                    borderRadius: 'large',
                })}>
                    {children}
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}
