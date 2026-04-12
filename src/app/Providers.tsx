'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { useState } from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
  // Ensure the query client is instantiated once per session
  const [client] = useState(() => queryClient);

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
