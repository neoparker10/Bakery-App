// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { nanoid } from 'nanoid'; // You'll need to install this package

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Clone the response early so we can modify it
  const response = NextResponse.next();
  
  // Admin path protection (your existing logic)
  if (path.startsWith('/admin')) {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });
    
    if (!token || token.role !== 'admin') {
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }
  }
  
  // Skip analytics tracking for certain paths
  if (
    path.startsWith('/api/') ||
    path.startsWith('/_next/') ||
    path.startsWith('/favicon.ico') ||
    path.startsWith('/api/analytics/')
  ) {
    return response;
  }
  
  // Analytics tracking
  // Get or create a session ID
  let sessionId = request.cookies.get('analytics_session')?.value;
  if (!sessionId) {
    sessionId = nanoid();
    response.cookies.set('analytics_session', sessionId, { 
      maxAge: 60 * 60 * 24, // 24 hours
      sameSite: 'lax',
      path: '/'
    });
  }
  
  // Add tracking headers to be processed by an API route
  const referrer = request.headers.get('referer') || '';
  const userAgent = request.headers.get('user-agent') || '';
  
  // Forward to API route asynchronously
  const trackingUrl = new URL('/api/analytics/track', request.url);
  trackingUrl.searchParams.set('path', path);
  trackingUrl.searchParams.set('sessionId', sessionId);
  trackingUrl.searchParams.set('referrer', referrer);
  trackingUrl.searchParams.set('userAgent', userAgent);
  
  // Fire and forget - don't await the result
  void fetch(trackingUrl.toString(), { method: 'POST' });
  
  return response;
}

// Update the matcher to include all routes for analytics tracking
// but still apply admin protection only to admin routes
export const config = {
  matcher: [
    // Admin protection routes
    '/admin/:path*',
    
    // Analytics tracking - match all routes except those we want to exclude
    '/((?!api/analytics/|_next/static|_next/image|favicon.ico).*)',
  ],
};