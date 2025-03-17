import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { authMiddleware, authMatch } from './middlewares/auth';
import { loginMatch, loginMiddleware } from './middlewares/login';

// ----------------------------------------------------------------------

export async function middleware(request: NextRequest) {
    const middlewares = generate([
        [authMiddleware, authMatch],
        [loginMiddleware, loginMatch],
    ]);

    for (const { middleware, match } of middlewares) {
        const isMatch = match(request);
        if (isMatch) {
            const response = await middleware(request);
            if (response) return response; // Break if a middleware returns a response
        }
    };

    return NextResponse.next();
}

export const config = {
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     */
    matcher: ['/((?!_next/static|_next/image|.*\\.png$).*)'],
}

// ----------------------------------------------------------------------

export type MiddlewareConfig = {
    middleware: (request: NextRequest) => null | any;
    match: (request: NextRequest) => Boolean;
};

export type MiddlewareFlat = [
    middleware: (request: NextRequest) => null | any,
    match: (request: NextRequest) => Boolean,
]

function generate(middlewareFlats: MiddlewareFlat[]): MiddlewareConfig[] {
    return middlewareFlats?.map(
        ([middleware, match]) => ({
            middleware,
            match,
        })
    )
}
