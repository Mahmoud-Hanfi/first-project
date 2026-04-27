/* eslint-disable */
import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";



declare module "next-auth" {
  interface User {
    id: string;
    name: string;
    email: string;
    accessToken: string;
  }

  interface Session {
    id: string;
    expires: string;
    user: {
      name: string;
      email: string;
    };
  }
}
declare module "next-auth/jwt" {
  interface JWT {
    routeToken: string;
    id: string;
  }
}
