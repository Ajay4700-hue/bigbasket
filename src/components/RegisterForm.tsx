"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter()
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const result = await axios.post("/api/auth/register", {
      name,
      email,
      password,
    });
    router.push("/login")
    console.log(result.data);
  } catch (error) {
    console.log(error);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-white overflow-hidden">
      {/* --- Left Side: Simple Text Branding --- */}
      <div className="hidden md:flex flex-col justify-center p-12 bg-green-600 text-white relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <h1 className="text-4xl font-extrabold mb-4 flex items-center gap-2">
            BigBasket <span className="text-yellow-400 text-5xl">.</span>
          </h1>

          <h2 className="text-6xl font-black leading-[1.1] mb-6">
            Freshness <br />
            <motion.span
              className="inline-block text-green-200 underline decoration-yellow-400 font-bold origin-center"
              animate={{
                rotate: [-1.5, 1.5, -1.5],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Handpicked
            </motion.span>
          </h2>

          <p className="text-green-50 text-xl max-w-sm font-light">
            Join the community and get access to exclusive farm-to-table deals.
          </p>
        </motion.div>
      </div>

      {/* --- Right Side: Registration Form --- */}
      <div className="flex items-center justify-center p-8 relative">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md space-y-8"
        >
          <header className="space-y-2 text-center md:text-left">
            <h2 className="text-4xl font-black text-gray-900 tracking-tight">
              Create Account
            </h2>
            <p className="text-gray-500 text-lg">
              Freshness is just a click away.
            </p>
          </header>

          {/* Google Auth Button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full flex items-center justify-center gap-3 py-4 border-2 border-gray-100 rounded-2xl shadow-sm hover:bg-gray-50 transition-all font-bold text-gray-700"
         onClick={()=>signIn("google",{callbackUrl:"/"})}
         >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </motion.button>

          <div className="flex items-center gap-4 text-gray-300 text-xs font-bold uppercase tracking-widest">
            <div className="h-[1px] bg-gray-100 flex-1"></div>
            <span>Or use Email</span>
            <div className="h-[1px] bg-gray-100 flex-1"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div className="relative group">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors"
                size={20}
              />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent border-2 rounded-2xl focus:bg-white focus:border-green-500 outline-none transition-all"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Email Input */}
            <div className="relative group">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors"
                size={20}
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent border-2 rounded-2xl focus:bg-white focus:border-green-500 outline-none transition-all"
                required
                onChange={(e)=>setEmail(e.target.value)}
                value={email}
              />
            </div>

            {/* Password Input with Eye Toggle */}
            <div className="relative group">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors"
                size={20}
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full pl-12 pr-12 py-4 bg-gray-50 border-transparent border-2 rounded-2xl focus:bg-white focus:border-green-500 outline-none transition-all"
                required
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-600 transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl hover:bg-green-600 transition-colors disabled:opacity-70"
            >
              {isLoading ? "Cooking your account..." : "Join BigBasket"}
              {!isLoading && <ArrowRight size={20} />}
            </motion.button>
          </form>

          <p className="text-center text-gray-500 font-medium">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-green-600 font-bold hover:underline transition-all"
            >
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
