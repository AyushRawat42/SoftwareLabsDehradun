import { NextResponse, type NextRequest } from 'next/server';

const CANONICAL_ORIGIN = 'https://www.thesoftwarelab.in';
const APEX_HOST = 'thesoftwarelab.in';

export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV !== 'production') {
    return NextResponse.next();
  }

  const forwardedHost = request.headers.get('x-forwarded-host');
  const rawHost = (forwardedHost ?? request.headers.get('host') ?? '').split(',')[0].trim();
  const hostname = rawHost.split(':')[0].toLowerCase();

  if (hostname === APEX_HOST) {
    const targetUrl = new URL(`${request.nextUrl.pathname}${request.nextUrl.search}`, CANONICAL_ORIGIN);
    return NextResponse.redirect(targetUrl, { status: 301 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
