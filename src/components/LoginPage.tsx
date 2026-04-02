import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Eye, EyeOff, Github, Chrome as Google } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

export default function LoginPage({ onLoginSuccess, onBack }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-spotify-dark to-black flex flex-col items-center py-8 px-4">
      {/* Logo */}
      <div 
        onClick={onBack}
        className="flex items-center gap-2 mb-12 cursor-pointer hover:scale-105 transition-transform"
      >
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black">
          <Music size={24} fill="black" />
        </div>
        <span className="text-2xl font-bold tracking-tighter text-white">Spotify Clone</span>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[450px] bg-black rounded-xl p-10 shadow-2xl border border-white/5"
      >
        <h1 className="text-3xl font-bold text-center mb-8">Log in to Spotify</h1>

        <div className="flex flex-col gap-3 mb-8">
          <SocialButton icon={<Google size={20} />} label="Continue with Google" />
          <SocialButton icon={<Github size={20} />} label="Continue with GitHub" />
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-[1px] bg-white/10" />
          <span className="text-xs font-bold text-spotify-gray uppercase tracking-widest">or</span>
          <div className="flex-1 h-[1px] bg-white/10" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold">Email or username</label>
            <input 
              type="text" 
              placeholder="Email or username"
              required
              className="bg-spotify-dark border border-spotify-gray/30 rounded-md px-4 py-3 focus:outline-none focus:border-white transition-colors placeholder:text-spotify-gray/50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Password"
                required
                className="w-full bg-spotify-dark border border-spotify-gray/30 rounded-md px-4 py-3 focus:outline-none focus:border-white transition-colors placeholder:text-spotify-gray/50"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-spotify-gray hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <div className="w-10 h-5 bg-spotify-green rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
            </div>
            <span className="text-sm font-medium">Remember me</span>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            className="bg-spotify-green text-black font-bold py-3 rounded-full mt-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              "Log In"
            )}
          </motion.button>
        </form>

        <div className="text-center mt-8">
          <span className="text-spotify-gray hover:text-spotify-green hover:underline cursor-pointer text-sm font-bold">Forgot your password?</span>
        </div>

        <div className="h-[1px] bg-white/10 my-8" />

        <div className="text-center">
          <span className="text-spotify-gray text-sm">Don't have an account? </span>
          <span className="text-white hover:text-spotify-green hover:underline cursor-pointer text-sm font-bold">Sign up for Spotify</span>
        </div>
      </motion.div>

      <p className="text-[10px] text-spotify-gray mt-12 max-w-[450px] text-center leading-relaxed">
        This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
      </p>
    </div>
  );
}

function SocialButton({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <motion.button 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center justify-center gap-4 border border-spotify-gray/50 rounded-full py-3 hover:border-white transition-colors font-bold text-sm"
    >
      {icon}
      {label}
    </motion.button>
  );
}
