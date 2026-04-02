import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Play, Clock, Heart, Search as SearchIcon, X } from 'lucide-react';
import { MOCK_PLAYLISTS, MOCK_SONGS } from '../constants';
import { Song } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MainContentProps {
  onPlaySong: (song: Song) => void;
  currentSong: Song | null;
  activeSubView: 'home' | 'search';
}

export default function MainContent({ onPlaySong, currentSong, activeSubView }: MainContentProps) {
  const [headerOpacity, setHeaderOpacity] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const featuredPlaylist = MOCK_PLAYLISTS[0];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    const opacity = Math.min(1, scrollTop / 300);
    setHeaderOpacity(opacity);
  };

  const filteredSongs = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return MOCK_SONGS.filter(song => 
      song.title.toLowerCase().includes(query) || 
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const filteredPlaylists = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return MOCK_PLAYLISTS.filter(playlist => 
      playlist.name.toLowerCase().includes(query) || 
      playlist.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div 
      className="flex-1 bg-gradient-to-b from-indigo-900/40 to-spotify-dark overflow-y-auto rounded-lg m-2 ml-0 relative scroll-smooth"
      onScroll={handleScroll}
    >
      {/* Header */}
      <header 
        className="sticky top-0 z-20 p-4 flex items-center justify-between transition-colors duration-300"
        style={{ backgroundColor: `rgba(18, 18, 18, ${headerOpacity})` }}
      >
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2">
            <motion.button whileHover={{ scale: 1.05 }} className="w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white">
              <ChevronLeft size={20} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} className="w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white">
              <ChevronRight size={20} />
            </motion.button>
          </div>
          
          {activeSubView === 'search' && (
            <motion.div 
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              className="relative max-w-md w-full ml-2"
            >
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-spotify-gray">
                <SearchIcon size={20} />
              </div>
              <input 
                type="text"
                placeholder="What do you want to listen to?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-spotify-light hover:bg-spotify-hover focus:bg-spotify-hover text-white pl-10 pr-10 py-2.5 rounded-full text-sm font-medium border-none outline-none ring-2 ring-transparent focus:ring-white/20 transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-3 flex items-center text-spotify-gray hover:text-white"
                >
                  <X size={20} />
                </button>
              )}
            </motion.div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="hidden md:block bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold hover:scale-105 transition-transform">Explore Premium</button>
          <button className="bg-black/40 text-white px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1 hover:scale-105 transition-transform border border-white/10">
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-[10px] font-bold">Y</div>
            <span className="hidden sm:inline">Yash</span>
          </button>
        </div>
      </header>

      <div className="p-6 pt-2">
        <AnimatePresence mode="wait">
          {activeSubView === 'home' ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold mb-6"
              >
                Good afternoon
              </motion.h1>
              
              {/* Quick Access Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {MOCK_PLAYLISTS.map((playlist, idx) => (
                  <motion.div 
                    key={playlist.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                    className="bg-white/10 rounded-md flex items-center gap-4 overflow-hidden cursor-pointer group relative shadow-lg"
                  >
                    <img src={playlist.coverUrl} alt={playlist.name} className="w-20 h-20 shadow-2xl" referrerPolicy="no-referrer" />
                    <span className="font-bold truncate pr-12">{playlist.name}</span>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute right-4 w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center text-black shadow-2xl opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                    >
                      <Play size={24} fill="black" className="ml-1" />
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              {/* Featured Section */}
              <section className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold hover:underline cursor-pointer">Made For You</h2>
                  <span className="text-spotify-gray text-sm font-bold hover:underline cursor-pointer">Show all</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {MOCK_PLAYLISTS.map((playlist, idx) => (
                    <PlaylistCard key={playlist.id} playlist={playlist} delay={idx * 0.1} />
                  ))}
                </div>
              </section>

              {/* Song List */}
              <section className="mb-20">
                <h2 className="text-2xl font-bold mb-4">Recommended Songs</h2>
                <div className="flex flex-col">
                  <div className="grid grid-cols-[16px_1fr_1fr_40px] gap-4 px-4 py-2 text-spotify-gray text-sm border-b border-white/10 mb-2 uppercase tracking-widest font-medium">
                    <span>#</span>
                    <span>Title</span>
                    <span>Album</span>
                    <div className="flex justify-center"><Clock size={16} /></div>
                  </div>
                  <AnimatePresence>
                    {featuredPlaylist.songs.map((song, index) => (
                      <SongRow 
                        key={song.id} 
                        song={song} 
                        index={index + 1} 
                        onPlay={() => onPlaySong(song)}
                        isActive={currentSong?.id === song.id}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div 
              key="search"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[70vh]"
            >
              {!searchQuery.trim() ? (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Browse all</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {['Podcasts', 'Live Events', 'Made For You', 'New Releases', 'Hindi', 'Punjabi', 'Tamil', 'Telugu', 'Charts', 'Pop', 'Hip-Hop', 'Dance/Electronic'].map((category, idx) => (
                      <motion.div 
                        key={category}
                        whileHover={{ scale: 1.02 }}
                        className="aspect-square rounded-lg p-4 relative overflow-hidden cursor-pointer shadow-lg"
                        style={{ backgroundColor: `hsl(${idx * 30}, 70%, 40%)` }}
                      >
                        <span className="text-xl font-bold">{category}</span>
                        <img 
                          src={`https://picsum.photos/seed/${category}/100/100`} 
                          alt={category}
                          className="absolute -right-4 -bottom-4 w-24 h-24 rotate-[25deg] shadow-2xl"
                          referrerPolicy="no-referrer"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-8">
                  {filteredSongs.length > 0 && (
                    <section>
                      <h2 className="text-2xl font-bold mb-4">Songs</h2>
                      <div className="flex flex-col">
                        {filteredSongs.map((song, index) => (
                          <SongRow 
                            key={song.id} 
                            song={song} 
                            index={index + 1} 
                            onPlay={() => onPlaySong(song)}
                            isActive={currentSong?.id === song.id}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {filteredPlaylists.length > 0 && (
                    <section>
                      <h2 className="text-2xl font-bold mb-4">Playlists</h2>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {filteredPlaylists.map((playlist, idx) => (
                          <PlaylistCard key={playlist.id} playlist={playlist} delay={idx * 0.1} />
                        ))}
                      </div>
                    </section>
                  )}

                  {filteredSongs.length === 0 && filteredPlaylists.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                      <h3 className="text-2xl font-bold mb-2">No results found for "{searchQuery}"</h3>
                      <p className="text-spotify-gray">Please check your spelling or try using different keywords.</p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function PlaylistCard({ playlist, delay }: { playlist: any, delay: number, key?: React.Key }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ backgroundColor: '#282828', y: -5 }}
      className="bg-spotify-light/40 p-4 rounded-lg transition-all cursor-pointer group shadow-xl"
    >
      <div className="relative mb-4">
        <img src={playlist.coverUrl} alt={playlist.name} className="w-full aspect-square rounded-md shadow-2xl object-cover" referrerPolicy="no-referrer" />
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="absolute right-2 bottom-2 w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center text-black shadow-2xl opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
        >
          <Play size={24} fill="black" className="ml-1" />
        </motion.button>
      </div>
      <h3 className="font-bold text-white truncate mb-1">{playlist.name}</h3>
      <p className="text-sm text-spotify-gray line-clamp-2 leading-relaxed">{playlist.description}</p>
    </motion.div>
  );
}

function SongRow({ song, index, onPlay, isActive }: { song: Song, index: number, onPlay: () => void, isActive: boolean, key?: React.Key }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
      onClick={onPlay}
      className={`grid grid-cols-[16px_1fr_1fr_40px] gap-4 px-4 py-2 rounded-md cursor-pointer group items-center transition-colors ${isActive ? 'text-spotify-green' : 'text-white'}`}
    >
      <div className="flex items-center justify-center">
        <span className={`text-sm group-hover:hidden ${isActive ? 'text-spotify-green' : 'text-spotify-gray'}`}>{index}</span>
        <Play size={14} className={`hidden group-hover:block fill-current ${isActive ? 'text-spotify-green' : 'text-white'}`} />
      </div>
      <div className="flex items-center gap-3 overflow-hidden">
        <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded shadow-md" referrerPolicy="no-referrer" />
        <div className="flex flex-col overflow-hidden">
          <span className={`font-medium truncate ${isActive ? 'text-spotify-green' : 'text-white'}`}>{song.title}</span>
          <span className="text-sm text-spotify-gray group-hover:text-white truncate">{song.artist}</span>
        </div>
      </div>
      <span className="text-sm text-spotify-gray group-hover:text-white truncate">{song.album}</span>
      <div className="flex items-center justify-end gap-4">
        <motion.button 
          whileTap={{ scale: 1.5 }}
          className={`opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'text-spotify-green' : 'text-spotify-gray hover:text-white'}`}
        >
          <Heart size={16} />
        </motion.button>
        <span className="text-sm text-spotify-gray w-10 text-right">{song.duration}</span>
      </div>
    </motion.div>
  );
}
