import NextAuth, { DefaultSession, DefaultUser } from 'next-auth';

declare module 'next-auth' {
  // Extend the Session data type to add properties to `session.user`
  interface Session extends DefaultSession {
    user: {
      id: string;
      name: string;
      email: string;
      // additionals
      isAdmin: boolean;
    };
  }

  // Extend the User data type to add properties when returning from `authorize`
  interface User extends DefaultUser {
    id: string;
    name: string;
    email: string;
    isAdmin: boolean;
  }
}

declare module 'next-auth/jwt' {
  // Extend the JWT Token data type to store additional properties in the `token` (in `jwt callback`)
  interface JWT {
    id: string;
    email: string;
    isAdmin: boolean;
  }
}
