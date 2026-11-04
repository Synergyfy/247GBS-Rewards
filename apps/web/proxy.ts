import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { getPublicOrigin } from './lib/public-url';
// import { getCookieValue } from './services/getCookieValue';

export default function proxy(req: NextRequest) {
  // Root page now serves the main landing page directly (no redirect)

  if (req.nextUrl.pathname === '/loyalty-admin') {
    const token = req.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/signin', getPublicOrigin(req)));
    }
  }

  const excludedPaths = [
    '/landing',
    '/campaign/signup',
    '/campaign/login',
    '/staff/login',
  ];

  if (excludedPaths.includes(req.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const isStaffCodeRoute = req.nextUrl.pathname.match(/^\/staff\/[^\/]+$/);
  if (isStaffCodeRoute) {
    return NextResponse.next();
  }

  const isCampaignCodeRoute =
    req.nextUrl.pathname.match(/^\/campaign\/[^\/]+$/);
  if (isCampaignCodeRoute) {
    return NextResponse.next();
  }

  if (req.nextUrl.pathname.startsWith('/dashboard')) {
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.redirect(new URL('/landing', getPublicOrigin(req)));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/loyalty-admin',
    '/dashboard',
    '/staff/:path*',
    '/campaign/:path*',
  ],
};
