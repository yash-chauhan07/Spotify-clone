import React, { useState } from 'react';
import { Home, Search, Library, Plus, Heart, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  activeSubView: 'home' | 'search';
  onSubViewChange: (view: 'home' | 'search') => void;
}

export default function Sidebar({ activeSubView, onSubViewChange }: SidebarProps) {
  return (
    <div className="w-64 bg-black flex flex-col h-full p-2 gap-2 select-none">
      {/* Navigation */}
      <div className="bg-spotify-dark rounded-lg p-4 flex flex-col gap-4">
        <NavItem 
          icon={<Home size={24} fill={activeSubView === 'home' ? 'currentColor' : 'none'} />} 
          label="Home" 
          active={activeSubView === 'home'} 
          onClick={() => onSubViewChange('home')}
        />
        <NavItem 
          icon={<Search size={24} strokeWidth={activeSubView === 'search' ? 3 : 2} />} 
          label="Search" 
          active={activeSubView === 'search'} 
          onClick={() => onSubViewChange('search')}
        />
      </div>

      {/* Library */}
      <div className="bg-spotify-dark rounded-lg flex-1 flex flex-col overflow-hidden">
        <div className="p-4 flex items-center justify-between text-spotify-gray hover:text-white transition-colors cursor-pointer group">
          <div className="flex items-center gap-2">
            <Library size={24} />
            <span className="font-bold">Your Library</span>
          </div>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.div whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }} className="p-1 rounded-full">
              <Plus size={20} />
            </motion.div>
            <motion.div whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }} className="p-1 rounded-full">
              <ArrowRight size={20} />
            </motion.div>
          </div>
        </div>

        <div className="px-2 flex flex-col gap-2 overflow-y-auto flex-1 pb-4">
          <div className="flex gap-2 mb-4 px-2">
            <span className="bg-spotify-light px-3 py-1 rounded-full text-sm font-medium hover:bg-spotify-hover cursor-pointer whitespace-nowrap transition-colors">Playlists</span>
            <span className="bg-spotify-light px-3 py-1 rounded-full text-sm font-medium hover:bg-spotify-hover cursor-pointer whitespace-nowrap transition-colors">Artists</span>
          </div>

          {/* Library Items */}
          <LibraryItem 
            title="Liked Songs" 
            subtitle="Playlist • 124 songs" 
            icon={<div className="w-12 h-12 bg-gradient-to-br from-indigo-700 to-blue-300 rounded flex items-center justify-center text-white shadow-lg"><Heart fill="white" size={20} /></div>}
          />
          <LibraryItem 
            title="Your Episodes" 
            subtitle="Saved & downloaded episodes" 
            icon={<div className="w-12 h-12 bg-spotify-green/20 rounded flex items-center justify-center text-spotify-green shadow-lg"><Plus size={20} /></div>}
          />
          <AnimatePresence>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <LibraryItem 
                key={i}
                title={`My Playlist #${i}`} 
                subtitle="Playlist • User" 
                image={`https://picsum.photos/seed/playlist${i}/48/48`}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Logout Button */}
        <div className="p-4 border-t border-white/5">
          <motion.button 
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.dispatchEvent(new CustomEvent('logout'))}
            className="w-full flex items-center gap-3 p-2 rounded-md text-spotify-gray hover:text-white transition-colors font-bold"
          >
            <div className="w-8 h-8 bg-spotify-light rounded-full flex items-center justify-center">
              <ArrowRight size={18} className="rotate-180" />
            </div>
            Log out
          </motion.button>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <motion.div 
      onClick={onClick}
      whileHover={{ x: 4 }}
      className={`flex items-center gap-4 cursor-pointer transition-all duration-200 ${active ? 'text-white' : 'text-spotify-gray hover:text-white'}`}
    >
      {icon}
      <span className="font-bold">{label}</span>
    </motion.div>
  );
}

function LibraryItem({ title, subtitle, image, icon }: { title: string, subtitle: string, image?: string, icon?: React.ReactNode, key?: React.Key }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-3 p-2 rounded-md cursor-pointer group transition-colors"
    >
      {image ? (
        <img src={image} alt={title} className="w-12 h-12 rounded object-cover shadow-md" referrerPolicy="no-referrer" />
      ) : (
        icon
      )}
      <div className="flex flex-col overflow-hidden">
        <span className="font-medium text-white truncate group-hover:text-spotify-green transition-colors">{title}</span>
        <span className="text-sm text-spotify-gray truncate">{subtitle}</span>
      </div>
    </motion.div>
  );
}
