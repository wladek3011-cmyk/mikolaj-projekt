import React, { useState, useEffect } from 'react';
import ReactPlayer from 'react-player/youtube';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const SONGS = [
  { url: 'https://www.youtube.com/watch?v=rZCEBibnRM8', title: 'Last Christmas' },
  { url: 'https://www.youtube.com/watch?v=GJvGf_ifiKw', title: 'All I Want for Christmas Is You' },
  { url: 'https://www.youtube.com/watch?v=IEwwQkqJbN8', title: 'It\'s Beginning to Look a Lot Like Christmas' }
];

const MusicPlayer = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false); // Start false, wait for interaction
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [volume, setVolume] = useState(0.3); // Start with lower volume
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const handleInteraction = () => {
      setIsPlaying(true);
      // Remove listeners after first interaction to prevent resetting state later
      ['click', 'scroll', 'keydown', 'touchstart'].forEach(event => 
        window.removeEventListener(event, handleInteraction)
      );
    };

    // Add listeners for common user interactions to trigger autoplay
    ['click', 'scroll', 'keydown', 'touchstart'].forEach(event => 
      window.addEventListener(event, handleInteraction)
    );

    return () => {
      ['click', 'scroll', 'keydown', 'touchstart'].forEach(event => 
        window.removeEventListener(event, handleInteraction)
      );
    };
  }, []);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % SONGS.length);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
  };

  const toggleMute = () => setIsMuted(!isMuted);

  if (!isMounted) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col items-end">
      {/* Hidden Player for Audio */}
      <div className="hidden">
        <ReactPlayer
          url={SONGS[currentSongIndex].url}
          playing={isPlaying}
          volume={isMuted ? 0 : volume}
          muted={isMuted}
          onEnded={handleNext}
          width="0"
          height="0"
          config={{
            youtube: {
              playerVars: { showinfo: 0, controls: 0 }
            }
          }}
        />
      </div>

      <motion.div 
        layout
        className={cn(
          "bg-white/90 backdrop-blur-md shadow-2xl border-2 border-red-100 overflow-hidden transition-all duration-300",
          isExpanded ? "rounded-2xl p-4 w-64" : "rounded-full p-2 w-12 h-12 flex items-center justify-center cursor-pointer hover:scale-110"
        )}
        onClick={() => !isExpanded && setIsExpanded(true)}
      >
        <AnimatePresence mode="wait">
          {!isExpanded ? (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Music className={cn("w-6 h-6 text-red-700", isPlaying && "animate-pulse")} />
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <div className="flex items-center justify-between mb-3 border-b border-red-100 pb-2">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Music className="w-4 h-4 text-red-700 shrink-0" />
                  <span className="text-xs font-bold text-amber-900 truncate">
                    {SONGS[currentSongIndex].title}
                  </span>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  &times;
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 mb-3">
                <button 
                  onClick={handlePrev}
                  className="p-2 text-amber-900 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button 
                  onClick={handlePlayPause}
                  className="p-3 bg-red-700 text-white rounded-full hover:bg-red-800 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                </button>

                <button 
                  onClick={handleNext}
                  className="p-2 text-amber-900 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-2 px-1">
                <button onClick={toggleMute} className="text-gray-500 hover:text-red-700">
                  {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    if (parseFloat(e.target.value) > 0) setIsMuted(false);
                  }}
                  className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-700"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default MusicPlayer;