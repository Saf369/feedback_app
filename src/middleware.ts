import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";


export async function middleware(request: NextRequest) {
    const token = await getToken({ req: request });
    const url = request.nextUrl;

    // Case 1: User is authenticated and trying to access auth-related pages (sign-in, sign-up, home, verify)
    // Redirect them to dashboard
    if (
        token &&
        (url.pathname.startsWith('/sign-in') ||
            url.pathname.startsWith('/sign-up') ||
            url.pathname.startsWith('/verify') ||
            url.pathname === '/')
    ) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Case 2: User is NOT authenticated and trying to access protected pages (dashboard)
    // Redirect them to sign-in
    if (!token && url.pathname.startsWith('/dashboard')) {
        return NextResponse.redirect(new URL('/sign-in', request.url));
    }

    // Allow all other requests to proceed
    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*',
        '/sign-in',
        '/sign-up',
        '/',
        '/verify/:path*'],
};

