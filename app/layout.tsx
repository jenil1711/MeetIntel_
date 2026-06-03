import { ReactNode } from "react";
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "react-datepicker/dist/react-datepicker.css";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MeetIntel",
  description: "AI-powered meeting intelligence — live transcription, summaries, and Q&A",
  icons: {
    icon: "/icons/logo.svg",
  },
};

const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim();

const clerkAppearance = {
  layout: {
    socialButtonsVariant: "iconButton" as const,
    logoImageUrl: "/icons/yoom-logo.svg",
  },
  variables: {
    colorText: "#fff",
    colorPrimary: "#0E78F9",
    colorBackground: "#1C1F2E",
    colorInputBackground: "#252A41",
    colorInputText: "#fff",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-dark-2`}>
        {clerkPublishableKey ? (
          <ClerkProvider
            publishableKey={clerkPublishableKey}
            appearance={clerkAppearance}
            signInUrl={process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || '/sign-in'}
            signUpUrl={process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || '/sign-up'}
            afterSignInUrl={process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL || '/'}
            afterSignUpUrl={process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL || '/setup'}
          >
            <Toaster />
            {children}
          </ClerkProvider>
        ) : (
          <>
            <Toaster />
            {children}
          </>
        )}
      </body>
    </html>
  );
}
