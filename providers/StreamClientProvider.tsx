'use client';

import { ReactNode, useEffect, useState } from 'react';
import { StreamVideoClient, StreamVideo } from '@stream-io/video-react-sdk';
import { useUser } from '@clerk/nextjs';

import { tokenProvider } from '@/actions/stream.actions';
import Loader from '@/components/Loader';

const API_KEY = process.env.NEXT_PUBLIC_STREAM_API_KEY?.trim();
const CLERK_KEY = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim();

/** Only mount when Stream keys exist — avoids hooks outside StreamVideo context */
const StreamVideoProviderInner = ({ children }: { children: ReactNode }) => {
  const [videoClient, setVideoClient] = useState<StreamVideoClient>();
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (!isLoaded || !user || !API_KEY) return;

    const getDisplayName = () => {
      if (user?.fullName) return user.fullName;
      if (user?.firstName && user?.lastName) {
        return `${user.firstName} ${user.lastName}`;
      }
      if (user?.emailAddresses?.[0]?.emailAddress) {
        return user.emailAddresses[0].emailAddress.split('@')[0];
      }
      return user?.username || 'Meeting Participant';
    };

    const client = new StreamVideoClient({
      apiKey: API_KEY,
      user: {
        id: user.id,
        name: getDisplayName(),
        image: user.imageUrl,
      },
      tokenProvider,
    });

    setVideoClient(client);

    return () => {
      client.disconnectUser().catch(() => {});
    };
  }, [user, isLoaded]);

  if (!isLoaded || !user) return <>{children}</>;

  if (!videoClient) return <Loader />;

  return <StreamVideo client={videoClient}>{children}</StreamVideo>;
};

const StreamVideoProvider = ({ children }: { children: ReactNode }) => {
  if (!CLERK_KEY || !API_KEY) {
    return <>{children}</>;
  }

  return <StreamVideoProviderInner>{children}</StreamVideoProviderInner>;
};

export default StreamVideoProvider;
