import { error } from "console";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";
export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "myLogin", // name button when click his
      credentials: {
        email: {
          label: "email",
          type: "email",
          placeholder: "example@example.com",
        },
        password: {
          label: "password",
          type: "password",
          placeholder: "*********",
        },
      },
      async authorize(Credentials, req) {
        try {
          const res = await fetch(
            `https://ecommerce.routemisr.com/api/v1/auth/signin`,
            {
              method: "POST",
              body: JSON.stringify({
                email: Credentials?.email,
                password: Credentials?.password,
              }),
              headers: { "content-type": "application/json" },
            },
          );

          const result = await res.json();

          if (!res.ok) {
            throw new Error(result.message);
          }
          console.log("autrizeresult",result);
          
          const jwt: { id: string } = jwtDecode(result.token);
          console.log(jwt);

          return {
            id: jwt.id,
            name: result.user.name,
            email: result.user.email,
            accessToken: result.token,
          };
        } catch (err) {
          console.log("errror from api", err);
          throw new Error((err as Error).message);
        }
      },
    }),
  ],
  callbacks: {
    jwt(param) {
      if (param.user) {
        param.token.routeToken = param.user.accessToken;
        param.token.id = param.user.id;
      }
      return param.token;
    },
    session({session, token}) {
      session.id = token.id

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};
