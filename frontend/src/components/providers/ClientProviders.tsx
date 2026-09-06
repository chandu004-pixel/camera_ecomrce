'use client';

import React from 'react';
import { StoreProvider } from '@/context/StoreContext';

interface ClientProvidersProps {
  children: React.ReactNode;
}

/**
 * Clean architectural wrapper for isolating all client-side context providers
 * from server-rendered Next.js root layout.
 */
export function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <StoreProvider>
      {children}
    </StoreProvider>
  );
}
