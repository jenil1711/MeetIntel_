'use client';

import Image from 'next/image';
import Link from 'next/link';
import { SignedIn, UserButton } from '@clerk/nextjs';

import MobileNav from './MobileNav';

const hasClerk = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim();

const Navbar = () => {
  return (
    <nav className="flex-between fixed z-50 w-full bg-dark-1 px-6 py-4 lg:px-10">
      <Link href="/" className="flex items-center gap-1">
        <Image
          src="/icons/logo.svg"
          width={32}
          height={32}
          alt="MeetIntel logo"
          className="max-sm:size-10"
        />
        <p className="text-[26px] font-extrabold text-white max-sm:hidden">
          MeetIntel
        </p>
      </Link>
      <div className="flex-between gap-5">
        {hasClerk ? (
          <SignedIn>
            <UserButton afterSignOutUrl="/sign-in" />
          </SignedIn>
        ) : (
          <Link
            href="/env-setup"
            className="rounded-lg bg-blue-1 px-4 py-2 text-sm font-medium text-white"
          >
            Complete setup
          </Link>
        )}

        <MobileNav />
      </div>
    </nav>
  );
};

export default Navbar;
