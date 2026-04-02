import React from 'react';
import { motion } from 'motion/react';
import { Play, Music, Headphones, Globe, Zap } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export default function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-spotify-black text-white selection:bg-spotify-green selection:text-black overflow-x-hidden">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-spotify-green rounded-full flex items-center justify-center text-black">
            <Music size={24} fill="black" />
          </div>
          <span className="text-2xl font-bold tracking-tighter">Spotify Clone</span>
        </div>
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-6 font-bold text-spotify-gray">
            <span className="hover:text-white cursor-pointer transition-colors">Premium</span>
            <span className="hover:text-white cursor-pointer transition-colors">Support</span>
            <span className="hover:text-white cursor-pointer transition-colors">Download</span>
          </div>
          <div className="h-6 w-[1px] bg-white/20 hidden md:block" />
          <div className="flex items-center gap-4">
            <button onClick={onLogin} className="font-bold text-spotify-gray hover:text-white transition-colors">Log in</button>
            <button onClick={onGetStarted} className="bg-white text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">Sign up</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-spotify-black to-spotify-black z-0" />
        
        {/* Floating Icons Background */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-20 left-[10%] text-spotify-green/20"
        >
          <Headphones size={120} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-[15%] text-indigo-500/20"
        >
          <Globe size={150} />
        </motion.div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none"
          >
            Music for <br />
            <span className="text-spotify-green">everyone.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-spotify-gray mb-10 max-w-2xl mx-auto font-medium"
          >
            Millions of songs and podcasts. No credit card needed.
          </motion.p>
          <motion.button 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="bg-spotify-green text-black px-10 py-4 rounded-full text-lg font-bold shadow-2xl shadow-spotify-green/20"
          >
            GET SPOTIFY FREE
          </motion.button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-spotify-dark">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Why Spotify?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <FeatureCard 
              icon={<Play className="text-spotify-green" size={40} />}
              title="Play your favorites."
              description="Listen to the songs you love, and discover new music and podcasts."
            />
            <FeatureCard 
              icon={<Zap className="text-spotify-green" size={40} />}
              title="Playlists made easy."
              description="We'll help you make playlists. Or enjoy playlists made by music experts."
            />
            <FeatureCard 
              icon={<Headphones className="text-spotify-green" size={40} />}
              title="Make it yours."
              description="Tell us what you like, and we'll recommend music for you."
            />
            <FeatureCard 
              icon={<Globe className="text-spotify-green" size={40} />}
              title="Save data."
              description="To use less data when you play music, turn on Data Saver in Settings."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-20 border-t border-white/10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black">
              <Music size={18} fill="black" />
            </div>
            <span className="text-xl font-bold tracking-tighter">Spotify Clone</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <span className="text-spotify-gray font-bold uppercase text-xs tracking-widest">Company</span>
              <span className="hover:text-spotify-green cursor-pointer">About</span>
              <span className="hover:text-spotify-green cursor-pointer">Jobs</span>
              <span className="hover:text-spotify-green cursor-pointer">For the Record</span>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-spotify-gray font-bold uppercase text-xs tracking-widest">Communities</span>
              <span className="hover:text-spotify-green cursor-pointer">For Artists</span>
              <span className="hover:text-spotify-green cursor-pointer">Developers</span>
              <span className="hover:text-spotify-green cursor-pointer">Advertising</span>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-spotify-gray font-bold uppercase text-xs tracking-widest">Useful Links</span>
              <span className="hover:text-spotify-green cursor-pointer">Support</span>
              <span className="hover:text-spotify-green cursor-pointer">Web Player</span>
              <span className="hover:text-spotify-green cursor-pointer">Free Mobile App</span>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-spotify-gray">
          <div className="flex gap-4">
            <span>Legal</span>
            <span>Privacy Center</span>
            <span>Privacy Policy</span>
            <span>Cookies</span>
            <span>About Ads</span>
          </div>
          <span>© 2026 Spotify Clone AB</span>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-2 shadow-xl">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-spotify-gray leading-relaxed">{description}</p>
    </div>
  );
}
