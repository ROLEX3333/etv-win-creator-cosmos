'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function WinPremiumLogo() {
  const luxuryEasing = [0.4, 0, 0.2, 1];

  // unified transitions
  const ambientTransition = {
    duration: 5,
    repeat: Infinity,
    ease: luxuryEasing
  };

  const ignitionTransition = {
    duration: 0.3,
    ease: 'easeOut'
  };

  return (
    <motion.div
      className="relative inline-flex items-center justify-center cursor-pointer group p-4"
      initial="ambient"
      animate="ambient"
      whileHover="ignited"
      variants={{
        ambient: { scale: 1 },
        ignited: { scale: 1.05 }
      }}
      transition={{ scale: ignitionTransition }}
    >
      {/* Background Nebula Wrapper */}
      <motion.div
        className="absolute inset-0 rounded-full blur-[40px] pointer-events-none mix-blend-screen"
        style={{
          background: 'radial-gradient(circle at center, #6fe3ff 0%, #3b0086 60%, transparent 100%)',
        }}
        variants={{
          ambient: {
            scale: [0.9, 1.15, 0.9],
            opacity: [0.4, 0.7, 0.4]
          },
          ignited: {
            scale: 1.15,
            opacity: 0.8
          }
        }}
        transition={{
          scale: {
            ambient: ambientTransition,
            ignited: ignitionTransition
          },
          opacity: {
            ambient: ambientTransition,
            ignited: ignitionTransition
          }
        }}
      />

      {/* Zero-Drift Container */}
      <div className="relative flex items-center justify-center z-10">

        {/* Base Typography Layer */}
        <motion.span
          className="font-mono font-black uppercase text-3xl md:text-5xl text-white whitespace-nowrap"
          variants={{
            ambient: {
              letterSpacing: ['0.3em', '0.5em', '0.3em'],
              paddingLeft: ['0.3em', '0.5em', '0.3em'],
              opacity: [0.4, 0.9, 0.4],
            },
            ignited: {
              letterSpacing: '0.5em',
              paddingLeft: '0.5em',
              opacity: 1,
            }
          }}
          transition={{
            letterSpacing: { ambient: ambientTransition, ignited: ignitionTransition },
            paddingLeft: { ambient: ambientTransition, ignited: ignitionTransition },
            opacity: { ambient: ambientTransition, ignited: ignitionTransition },
          }}
        >
          WIN
        </motion.span>

        {/* Chromatic Glow Overlay Layer */}
        <motion.span
          className="absolute inset-0 font-mono font-black uppercase text-3xl md:text-5xl text-transparent whitespace-nowrap flex items-center justify-center mix-blend-screen pointer-events-none"
          variants={{
            ambient: {
              letterSpacing: ['0.3em', '0.5em', '0.3em'],
              paddingLeft: ['0.3em', '0.5em', '0.3em'],
              opacity: 0,
              textShadow: '0px 0px 0px rgba(111,227,255,0)'
            },
            ignited: {
              letterSpacing: '0.5em',
              paddingLeft: '0.5em',
              opacity: 1,
              textShadow: '0px 0px 20px rgba(111,227,255,0.8), -3px 0px 15px rgba(111,227,255,0.8), 3px 0px 15px rgba(59,0,134,0.6)'
            }
          }}
          transition={{
            letterSpacing: { ambient: ambientTransition, ignited: ignitionTransition },
            paddingLeft: { ambient: ambientTransition, ignited: ignitionTransition },
            opacity: ignitionTransition,
            textShadow: ignitionTransition
          }}
        >
          WIN
        </motion.span>
      </div>
    </motion.div>
  );
}
