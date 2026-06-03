'use client';

import { useUser } from '@clerk/nextjs';
import Loader from './Loader';
import StreamSetupBanner from './StreamSetupBanner';
import MeetingTypeListWithStream from './MeetingTypeListWithStream';

const streamConfigured = !!process.env.NEXT_PUBLIC_STREAM_API_KEY?.trim();

const MeetingTypeList = () => {
  const { isLoaded, user } = useUser();

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center gap-4 py-12">
        <Loader compact />
        <p className="text-sm text-sky-2">Loading your account…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <p className="text-sky-2 py-8">
        Please sign in to use meetings.{' '}
        <a href="/sign-in" className="text-blue-400 underline">
          Sign in
        </a>
      </p>
    );
  }

  if (!streamConfigured) {
    return <StreamSetupBanner />;
  }

  return <MeetingTypeListWithStream />;
};

export default MeetingTypeList;
