import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

export const authHandler = NextAuth(authConfig);
export const { handlers, auth, signIn, signOut } = authHandler;
