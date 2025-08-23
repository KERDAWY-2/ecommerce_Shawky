/* eslint-disable @typescript-eslint/no-explicit-any */
import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import { PrismaAdapter } from "@auth/prisma-adapter";

import { signInSchema } from "./lib/validators";
import { compareSync } from "bcrypt-ts-edge";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "./db/prisma";

// the session by default has name,email,image from the user if we retrurned it in the object otherwise fields like the role and the id must be assigned manually by the token (the sub in the token is automatically be the user ID)

export const config: NextAuthConfig = {
  adapter: PrismaAdapter(prisma),
  trustHost: true,

  // === 1. Authentication Providers ===
  providers: [
    // Phone Number/Password Credentials
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        phone: { label: "Phone Number", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials) return null;

        try {
          // 1. Validate input via Zod
          const { phoneNumber, password } = await signInSchema.parseAsync(
            credentials
          );

          // 2. Look up user in DB by phone number
          const user = await prisma.user.findFirst({ where: { phoneNumber } });
          if (!user || !user.password) return null;

          // 3. Compare hashed passwords
          const isValid = compareSync(password, user.password);

          if (!isValid) return null;

          // 4. Return the user object (excluding sensitive fields)
          return {
            id: user.id,
            name: user.name,
            phoneNumber: user.phoneNumber,
            role: user.role,
            image: user.image,
          };
        } catch (err) {
          throw err;
        }
      },
    }),
  ],

  // === 2. Session Settings ===
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // === 3. Pages Override (optional) ===
  pages: {
    signIn: "/sign-in",
    error: "/sign-in", // display errors on the same page
  },

  // === 4. Callbacks ===
  callbacks: {
    //Attach the role to the token to attach later to the session and presist the cart when signing in and up
    async jwt({ token, user, trigger, session }: any) {
      //Assign user fields to token
      if (user) {
        token.role = user.role;
        token.phoneNumber = user.phoneNumber;
      }
      if (trigger === "signUp" || trigger === "signIn") {
        const sessionCartId = (await cookies()).get("sessionCartId")?.value;

        if (sessionCartId) {
          const sessionCart = await prisma.cart.findFirst({
            where: { sessionCartId },
          });
          if (sessionCart) {
            //delete any cart related to this user from before
            await prisma.cart.deleteMany({
              where: { userId: user.id },
            });

            //Assign a new cart to the current null user
            await prisma.cart.update({
              where: { id: sessionCart.id },
              data: { userId: user.id },
            });
          }
        }
      }
      if (session?.user.name && trigger === "update") {
        token.name = session.user.name;
      }

      return token;
    },
    // A. Customize JWT → session payload
    async session({ session, token }: any) {
      // Attach info to session
      session.user.id = token.sub!;
      session.user.role = token.role;
      session.user.name = token.name;
      session.user.phoneNumber = token.phoneNumber;

      return session;
    },

    // B. Control access to protected routes and put session cart id to match the user after logged in to it
    async authorized({ auth, request }) {
      // Array of regex patterns of paths we want to protect
      const protectedPaths = [
        /\/shipping-address/,
        /\/payment-method/,
        /\/place-order/,
        /\/profile/,
        /\/user\/(.*)/,
        /\/order\/(.*)/,
        /\/order-follow\/(.*)/,
        /\/admin/,
        /\/delivery$/,
        /\/delivery/,
        /\/delivery\/assigned/,
        /\/delivery\/order\/(.*)/,
        /\/delivery\/support/,
        /\/delivery\/history/,
        /\/support/,
      ];

      // Get pathname from the req URL object
      const { pathname } = request.nextUrl;

      // Check if user is not authenticated and accessing a protected path
      if (!auth && protectedPaths.some((p) => p.test(pathname))) return false;

      if (!request.cookies.get("sessionCartId")) {
        const sessionCartId = crypto.randomUUID();

        //Clone Request Headers
        const newRequestHeaders = new Headers(request.headers);

        //create new response send the new headers
        const response = NextResponse.next({
          request: {
            headers: newRequestHeaders,
          },
        });

        //set the new session cart id to the response cookies
        response.cookies.set("sessionCartId", sessionCartId);
        return response;
      }
      return true;
    },
  },
};

export const { auth, signIn, signOut, handlers } = NextAuth(config);
