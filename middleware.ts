import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/env-setup',
  '/api/health',
]);

const isProtectedRoute = createRouteMatcher([
  '/',
  '/upcoming(.*)',
  '/meeting(.*)',
  '/previous(.*)',
  '/recordings(.*)',
  '/personal-room(.*)',
  '/meetings(.*)',
  '/setup(.*)',
]);

export default clerkMiddleware(
  async (auth, req) => {
    if (!isPublicRoute(req) && isProtectedRoute(req)) {
      await auth().protect();
    }
  },
  {
    debug: process.env.NODE_ENV === 'development',
    authorizedParties: ['http://localhost:3000'],
  }
);

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
