import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TabSnowEffect = () => {
  // Create a fixed number of particles for the effect
  const particles = Array.from({ length: 15 });

  return (
    <div className="absolute -inset-3 pointer-events-none z-30 overflow-hidden rounded-xl">
      {particles.map((_, i) => {
        // Randomize parameters for each particle
        const randomLeft = Math.random() * 100;
        const randomDuration = 1 + Math.random() * 1.5;
        const randomDelay = Math.random() * 0.5;
        const size = 3 + Math.random() * 3;
        
        return (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full shadow-[0_0_4px_2px_rgba(255,255,255,0.8)]"
            style={{
              left: `${randomLeft}%`,
              width: size,
              height: size,
            }}
            initial={{ y: -10, opacity: 0, scale: 0 }}
            animate={{ 
              y: 80, // Fall down
              opacity: [0, 1, 0], // Fade in and out
              scale: [0, 1, 0.5], // Grow and shrink
              x: (Math.random() - 0.5) * 30 // Horizontal drift
            }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              delay: randomDelay,
              ease: "linear"
            }}
          />
        );
      })}
    </div>
  );
};

const BookTab = ({ label, image, isActive, onClick, side, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative group w-44 h-16 md:w-56 md:h-24 transition-all duration-300 ${
        isActive ? 'z-20 scale-110' : 'z-10 opacity-90 hover:opacity-100 hover:scale-105'
      }`}
      initial={{ x: side === 'left' ? 50 : -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title={label}
    >
      {/* Snow Effect on Hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30"
          >
            <TabSnowEffect />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Connection line to book */}
      <div 
        className={`absolute top-1/2 -translate-y-1/2 w-6 h-1 bg-amber-900/50 ${
          side === 'left' ? 'right-0 translate-x-1.5' : 'left-0 -translate-x-1.5'
        }`} 
      />
      
      <img 
        src={image} 
        alt={label}
        className={`w-full h-full object-contain drop-shadow-md ${
          isActive ? 'drop-shadow-xl' : ''
        }`}
      />
    </motion.button>
  );
};

export default BookTab;