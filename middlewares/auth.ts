import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { getToken } from "next-auth/jwt";
import { PATH_APP } from '@/constants/paths';
import { HTTP_STATUS_CODE } from '@/constants/status-codes';

// ----------------------------------------------------------------------

// List of routes to be protected
const PROTECTED_ROUTES = [
    PATH_APP.dashboard,
    PATH_APP.users.index,
    `${PATH_APP.posts.index}/`, // Chỉ chặn /posts/...
];
const PROTECTED_APIS = ["/api"];

// ----------------------------------------------------------------------

export function unauthorizedResponse(req: NextRequest, message: string = "Unauthorized: Invalid Token") {
    const isApiRoute = req.nextUrl.pathname.startsWith("/api");

    return isApiRoute
        ? NextResponse.json({ message }, { status: HTTP_STATUS_CODE.unauthorized }) // API → Return JSON error 401
        : NextResponse.redirect(new URL(PATH_APP.login, req.url)); // Page → Redirect to /login
}

// ----------------------------------------------------------------------

// Middleware 1: Check Authentication
async function authMiddleware(request: NextRequest) {
    // Decode token from cookie
    const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });

    // If not logged in
    if (!token) return unauthorizedResponse(request)

    // Check token expiration time
    const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
    if (token.exp && token.exp < currentTime) return unauthorizedResponse(request, "Unauthorized: Session Expired")

    // Check user existence in database
    // return unauthorizedResponse(request, "Unauthorized: User Not Found")

    // Continue processing the next middleware
    return null;
};

// ----------------------------------------------------------------------

function authMatch(request: NextRequest) {
    const { pathname } = request.nextUrl;
    return [...PROTECTED_APIS, ...PROTECTED_ROUTES].some((api) => pathname.startsWith(api));
}

// ----------------------------------------------------------------------

export { authMiddleware, authMatch };