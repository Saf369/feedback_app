import NextAuth, { NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import dbConnect from "./src/lib/dbConnect"
import User from "./src/model/User"
import UserModel from "./src/model/User"

export const nextAuthOptions: NextAuthOptions = {
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: any): Promise<any> {
        await dbConnect()
        try {
          const user = await UserModel.findOne({
            $or: [
              { email: credentials.identifier },
              { username: credentials.identifier }
            ]
          })
          if (!user) {
            throw new Error("No user found")
          }
          if (!user.isVerified) {
            throw new Error("please verify your account first")
          }

          const isMatchPassword = await bcrypt.compare(credentials.password, user.password)
          if (isMatchPassword) return user
          else {
            throw new Error("Invalid password")
          }

        } catch (err: any) {
          throw new Error(err)
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id?.toString()
        token.isVerified = user.isVerified
        token.isAcceptingMessage = user.isAcceptingMessage
        token.username = user.username
      }
      return token
    },
    async session({ session, token }) {
      session.user._id = token._id
      session.user.isVerified = token.isVerified
      session.user.isAcceptingMessage = token.isAcceptingMessage
      session.user.username = token.username
      return session
    },

  },
  pages: {
    signIn: "/sign-in",

  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.AUTH_SECRET,
}