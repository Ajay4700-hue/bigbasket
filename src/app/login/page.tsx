"use client";

import { useState } from "react";
import { Leaf, Truck, LogIn, ChevronRight, Eye, EyeOff, Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // New state for visibility
  const [loading, setLoading] = useState(false); // Loading state
    const router = useRouter()
    const session = useSession()
    console.log(session)
 const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  const res = await signIn("credentials", {
    email,
    password,
    redirect: false,
  });
  console.log(res)

  if (res?.ok) {
    router.push("/");
  } else {
    console.log("Invalid credentials");
    setLoading(false);
  }
};
  return (
    <div className="relative min-h-screen bg-[#F8F9F4] flex items-center justify-center p-4 md:p-8 overflow-hidden">      
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#84c225]/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-yellow-100/30 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT SIDE: FORM */}
        <div className="max-w-md w-full mx-auto order-2 md:order-1">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-10 group cursor-pointer">
              <div className="w-10 h-10 bg-[#84c225] rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-12 shadow-lg shadow-green-200">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <span className="font-bold tracking-tighter text-2xl text-gray-900">bigbasket</span>
            </div>
            
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">Welcome back</h1>
            <p className="text-gray-500 font-medium">Please enter your details to sign in.</p>
          </div>

          <button className="w-full flex items-center justify-center gap-3 border border-gray-200 py-3 rounded-2xl
           hover:bg-white hover:shadow-md transition-all active:scale-95 mb-6 bg-white
           shadow-sm font-semibold text-gray-700"
           onClick={()=>signIn("google", {callbackUrl:"/"})}
           >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335" />
            </svg>
            Sign in with Google
          </button>

          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-4 text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">OR</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5 mt-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 bg-white border border-gray-100 rounded-2xl focus:border-[#84c225] focus:ring-4 focus:ring-[#84c225]/10 outline-none transition-all shadow-sm"
                placeholder="name@company.com"
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 bg-white border border-gray-100 rounded-2xl focus:border-[#84c225] focus:ring-4 focus:ring-[#84c225]/10 outline-none transition-all shadow-sm pr-12"
                  placeholder="••••••••"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group w-full bg-[#1a1a1a] hover:bg-black disabled:bg-gray-800 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-black/10 active:scale-[0.98] mt-2 flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin text-[#84c225]" />
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Sign In
                  <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-10 font-medium" onClick={()=>router.push("/register")}>
            New here? <span className="text-[#84c225] font-bold cursor-pointer hover:underline underline-offset-4">Create an account</span>
          </p>
        </div>

        {/* RIGHT SIDE: TWO-IMAGE COLLAGE */}
        <div className="relative order-1 md:order-2 hidden md:block h-[600px]">
          <div className="relative h-full w-full overflow-hidden rounded-[60px] bg-gray-100 shadow-2xl ring-8 ring-white/50">
            <Image 
              src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=1000" 
              alt="Fresh Vegetables"
              fill
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 right-10 text-white">
               <h2 className="text-4xl font-black leading-tight tracking-tight">Freshness you <br/> can taste.</h2>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-12 w-64 h-64 p-3 bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] transform -rotate-3 transition-transform hover:rotate-0 duration-500 ring-4 ring-white/20">
            <div className="relative w-full h-full overflow-hidden rounded-[32px]">
              <Image 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600" 
                alt="Grocery Basket"
                fill
                unoptimized
                className="object-cover"
              />
              <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                <Truck className="w-3 h-3 text-[#84c225]" />
                <span className="text-[10px] font-black text-gray-800 tracking-wider">FAST DELIVERY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}