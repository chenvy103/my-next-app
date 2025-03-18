import type { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import authService from './modules/auth/auth.service';
import { PATH_APP } from './constants/paths';

// ----------------------------------------------------------------------

export const authConfig = {
  pages: {
    signIn: PATH_APP.login, // if not, will be redirected to NextAuth.js default page
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.isAdmin = user.isAdmin;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.sub || '';  // Add userID to session
      session.user.isAdmin = token.isAdmin;
      return session;
    },
  },
  debug: true, // Enable debugging
  providers: [
    Credentials({
      async authorize(credentials) {
        const { email, password } = credentials as { email: string; password: string };

        const user = await authService.authenticate({ email, password });

        if (!user) return null;

        return {
          id: user.id?.toString(), // Convert number to string
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin || false,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 60 * 60, // Token is valid for 1 hour
  },
  secret: process.env.AUTH_SECRET,
} satisfies NextAuthConfig;
