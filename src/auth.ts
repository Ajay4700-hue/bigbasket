import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import Google from "next-auth/providers/google";
import connectDB from "@/lib/databaseConnection";
import NextAuth from "next-auth";
import User from "./models/user.model";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await connectDB();
        //check user email and password its valid or not for authjs
        const email = credentials.email as string;
        const password = credentials.password as string;

        //found user by email
        const user = await User.findOne({ email });
        //if user not exists
        if (!user) {
          throw new Error("User is not found");
        }

        //matching password in auth using bcrypt
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          throw new Error("Incorrect password");
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider == "google") {
        await connectDB();
        let DBUser = await User.findOne({ email: user.email });
        if (!DBUser) {
          DBUser = await User.create({
            name: user.name,
            email: user.email,
            image: user.image,
          });
        }
        user.id = DBUser._id.toString();
        user.role = DBUser.role.toString();
      }
      return true;
    },
    jwt({ token, user,trigger,session }) {
      if (user) {
        //for this we have to create this file in src next-auth.d.ts
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = user.role;
      }
      if(trigger=="update"){
        token.role=session.role
      }
      return token;
    },
    session({ session, token }) { 
      if (session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 10 * 24 * 60 * 60 * 1000,
  },
  secret: process.env.AUTH_SECRET,
});
