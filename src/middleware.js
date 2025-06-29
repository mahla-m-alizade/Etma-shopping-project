import { NextResponse } from 'next/server';

export function middleware(request) {

  // Only perform redirects in production mode
  if (process.env.NODE_ENV === 'development') {
    return NextResponse.next();
  }

  const tokenValue = request.cookies.get('tokens')?.value;

  let AccountToken = null;


  try {
    if (tokenValue) {
      const parsedToken = JSON.parse(tokenValue);
      AccountToken = parsedToken[0]?.AccountToken || null;
    }
  } catch (error) {
    console.error('❌ Error parsing token:', error);
  }
  const isDashboardRoute = request.nextUrl.pathname.startsWith('/dashboard');
  if (isDashboardRoute && !AccountToken) {
    return NextResponse.redirect(new URL('/inaccessibility', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard(.*)']
};
