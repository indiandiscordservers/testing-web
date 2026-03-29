'use client';

import React from 'react';
import { motion } from 'framer-motion';

type MediaButtonProps = {
  label: string;
  mediaUrl: string; // .mp4, .webm, or .gif
  onClick?: () => void;
  className?: string;
};

export const MediaButton: React.FC<MediaButtonProps> = ({
  label,
  mediaUrl,
  onClick,
  className = '',
}) => {
  const isVideo = /\.(mp4|webm)$/i.test(mediaUrl);

  return (
    <motion.button
      className={`relative overflow-hidden rounded-2xl px-6 py-3 text-foreground font-semibold text-lg bg-card border border-border group shadow-lg hover:cursor-pointer transition-shadow duration-300 hover:shadow-xl hover:border-primary/40 ${className}`}
      whileHover="hover"
      initial="rest"
      animate="rest"
      onClick={onClick}
    >
      {isVideo ? (
        <motion.video
          className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          src={mediaUrl}
          muted
          loop
          playsInline
          autoPlay
        />
      ) : (
        <motion.img
          className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          src={mediaUrl}
          alt=""
          loading="lazy"
        />
      )}

      {/* Dark overlay on hover so text stays readable */}
      <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Button text */}
      <span className="relative z-20 transition-colors duration-300 group-hover:text-white drop-shadow-sm group-hover:drop-shadow-lg">
        {label}
      </span>
    </motion.button>
  );
};
