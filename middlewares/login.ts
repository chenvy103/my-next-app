import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { getToken } from "next-auth/jwt";
import { PATH_APP } from '@/constants/paths';

// ----------------------------------------------------------------------

async function loginMiddleware(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });

    if (token) {
        return NextResponse.redirect(new URL(PATH_APP.dashboard, req.url));
    }

    return null;
}

function loginMatch(req: NextRequest) {
    return req.nextUrl.pathname === PATH_APP.login;
}

export { loginMiddleware, loginMatch };