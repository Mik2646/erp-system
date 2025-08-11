// /src/lib/auth.ts
import CredentialsProvider from "next-auth/providers/credentials";
import type { NextAuthOptions } from "next-auth";

interface ExtendedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  villageId: number;
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        console.log("🟢 AUTHORIZE:", credentials);
        if (credentials?.email === "test@admin.com" && credentials?.password === "1234") {
          const user: ExtendedUser = {
            id: "1",
            name: "Admin",
            email: "test@admin.com",
            role: "ADMIN",
            villageId: 1,
          };
          return user;
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as ExtendedUser;
        token.id = u.id; 
        token.role = u.role;
        token.villageId = u.villageId;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id as string;
      session.user.role = token.role as string;
      session.user.villageId = token.villageId as number;
      return session;
    },
  },
  pages: {
    signIn: "/auth",
  },
  session: {
    strategy: "jwt",
  },
};
