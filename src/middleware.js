import { NextResponse } from 'next/server';

// Define protected routes that require authentication
const protectedRoutes = ['/dashboard', '/dashboard/:path*'];

export function middleware(request) {
  const token = request.cookies.get('tokens')?.value;

  const { AccountToken } = token ? JSON.parse(token)[0] : { AccountToken: null };

  // Check if the path starts with /dashboard
  const isDashboardRoute = request.nextUrl.pathname.startsWith('/dashboard');

  // If accessing dashboard without a token, redirect to inaccessibility page
  if (isDashboardRoute && !AccountToken) {
    const redirectUrl = new URL('/inaccessibility', request.url);
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

// Update matcher to only match dashboard routes
export const config = {
  matcher: ['/dashboard/:path*']
};
