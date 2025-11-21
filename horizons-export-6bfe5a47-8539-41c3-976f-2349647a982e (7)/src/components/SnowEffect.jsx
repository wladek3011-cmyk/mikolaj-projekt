import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SnowEffect = () => {
  const [snowflakes, setSnowflakes] = useState([]);

  useEffect(() => {
    const flakes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 5 + Math.random() * 10,
      size: 2 + Math.random() * 4,
      delay: Math.random() * 5,
      opacity: 0.3 + Math.random() * 0.7
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="absolute bg-white rounded-full"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity
          }}
          initial={{ y: -20, x: 0 }}
          animate={{
            y: '100vh',
            x: [0, 20, -20, 0],
          }}
          transition={{
            duration: flake.animationDuration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
            x: {
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
        />
      ))}
    </div>
  );
};

export default SnowEffect;