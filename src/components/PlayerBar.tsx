import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Maximize2, ListMusic, MonitorSpeaker, Plus } from 'lucide-react';
import { Song } from '../types';
import { motion } from 'motion/react';

interface PlayerBarProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export default function PlayerBar({ currentSong, isPlaying, onTogglePlay }: PlayerBarProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(70);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Parse duration string (M:SS) to seconds
  const getDurationInSeconds = (duration: string) => {
    const [minutes, seconds] = duration.split(':').map(Number);
    return minutes * 60 + seconds;
  };

  const durationSeconds = currentSong ? getDurationInSeconds(currentSong.duration) : 0;

  useEffect(() => {
    if (isPlaying && currentTime < durationSeconds) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= durationSeconds) {
            clearInterval(timerRef.current!);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, durationSeconds, currentTime]);

  // Reset timer when song changes
  useEffect(() => {
    setCurrentTime(0);
  }, [currentSong?.id]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    setCurrentTime(Math.floor(percentage * durationSeconds));
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, Math.round((x / rect.width) * 100)));
    setVolume(percentage);
  };

  if (!currentSong) return null;

  const progressPercentage = (currentTime / durationSeconds) * 100;

  return (
    <div className="h-24 bg-black border-t border-white/10 px-4 flex items-center justify-between z-50">
      {/* Song Info */}
      <div className="flex items-center gap-4 w-[30%]">
        <motion.img 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          key={currentSong.id}
          src={currentSong.coverUrl} 
          alt={currentSong.title} 
          className="w-14 h-14 rounded shadow-lg" 
          referrerPolicy="no-referrer" 
        />
        <div className="flex flex-col overflow-hidden">
          <span className="text-white font-medium hover:underline cursor-pointer truncate">{currentSong.title}</span>
          <span className="text-xs text-spotify-gray hover:underline hover:text-white cursor-pointer truncate">{currentSong.artist}</span>
        </div>
        <motion.button whileTap={{ scale: 0.9 }} className="text-spotify-gray hover:text-white ml-2">
          <Heart size={16} className="hover:text-spotify-green transition-colors" />
        </motion.button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 max-w-[40%] w-full">
        <div className="flex items-center gap-6 text-spotify-gray">
          <button className="hover:text-white transition-colors"><Shuffle size={18} /></button>
          <button className="hover:text-white transition-colors"><SkipBack size={20} fill="currentColor" /></button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onTogglePlay}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:bg-gray-200 transition-colors shadow-lg"
          >
            {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="ml-0.5" />}
          </motion.button>
          <button className="hover:text-white transition-colors"><SkipForward size={20} fill="currentColor" /></button>
          <button className="hover:text-white transition-colors"><Repeat size={18} /></button>
        </div>
        
        <div className="flex items-center gap-2 w-full text-xs text-spotify-gray">
          <span className="w-10 text-right">{formatTime(currentTime)}</span>
          <div 
            className="flex-1 h-1 bg-white/20 rounded-full relative group cursor-pointer"
            onClick={handleProgressClick}
          >
            <div 
              className="absolute top-0 left-0 h-full bg-white rounded-full group-hover:bg-spotify-green transition-colors" 
              style={{ width: `${progressPercentage}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-lg transition-opacity" 
              style={{ left: `${progressPercentage}%`, marginLeft: '-6px' }}
            />
          </div>
          <span className="w-10">{currentSong.duration}</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center justify-end gap-3 w-[30%] text-spotify-gray">
        <button className="hover:text-white transition-colors"><ListMusic size={18} /></button>
        <button className="hover:text-white transition-colors"><MonitorSpeaker size={18} /></button>
        <div className="flex items-center gap-2 w-40">
          <motion.button 
            whileTap={{ scale: 0.8 }}
            onClick={() => setVolume(prev => Math.max(0, prev - 10))}
            className="hover:text-white transition-colors"
          >
            <Volume2 size={18} className={volume === 0 ? 'text-red-500' : ''} />
          </motion.button>
          <div 
            className="flex-1 h-1 bg-white/20 rounded-full relative group cursor-pointer"
            onClick={handleVolumeClick}
          >
            <div 
              className="absolute top-0 left-0 h-full bg-white rounded-full group-hover:bg-spotify-green transition-colors" 
              style={{ width: `${volume}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-lg transition-opacity" 
              style={{ left: `${volume}%`, marginLeft: '-6px' }}
            />
          </div>
          <motion.button 
            whileTap={{ scale: 0.8 }}
            onClick={() => setVolume(prev => Math.min(100, prev + 10))}
            className="hover:text-white transition-colors"
          >
            <Plus size={14} />
          </motion.button>
        </div>
        <button className="hover:text-white transition-colors"><Maximize2 size={16} /></button>
      </div>
    </div>
  );
}

function Heart({ size, className }: { size: number, className?: string }) {
  const [liked, setLiked] = useState(false);
  return (
    <motion.div 
      onClick={() => setLiked(!liked)}
      whileTap={{ scale: 1.5 }}
    >
      <Play 
        size={size} 
        className={`${className} ${liked ? 'text-spotify-green fill-spotify-green' : ''}`} 
      />
    </motion.div>
  );
}
