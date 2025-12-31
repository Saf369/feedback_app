'use client';

import { signIn } from "next-auth/react";
import { useState } from "react";


export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await signIn("credentials", {
      email,
      password,
      callbackUrl: "/dashboard",
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-black text-white">
      <div className="p-8 border border-zinc-800 rounded-lg bg-zinc-900 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Sign In</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-2 bg-black border border-zinc-800 rounded focus:outline-none focus:border-zinc-500"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-2 bg-black border border-zinc-800 rounded focus:outline-none focus:border-zinc-500"
              placeholder="Enter your password"
              required
            />
          </div>
          <button
            type="submit"
            className="mt-4 px-4 py-2 bg-white text-black font-semibold rounded hover:bg-zinc-200 transition-colors"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
