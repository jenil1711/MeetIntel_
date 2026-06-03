import { ReactNode } from 'react';

import StreamVideoProvider from '@/providers/StreamClientProvider';

export const dynamic = 'force-dynamic';

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <main>
      <StreamVideoProvider>{children}</StreamVideoProvider>
    </main>
  );
};

export default RootLayout;
