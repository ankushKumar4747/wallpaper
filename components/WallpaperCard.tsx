
import React from 'react';
import { Link } from 'react-router-dom';
import { Wallpaper } from '../types';

interface WallpaperCardProps {
  wallpaper: Wallpaper;
}

export default function WallpaperCard({ wallpaper }: WallpaperCardProps) {
  return (
    <Link to={`/wallpaper/${wallpaper.id}`} className="group relative block w-full aspect-[2/3] bg-secondary-dark rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-glow-purple">
      <img
        src={wallpaper.imageUrl}
        alt={wallpaper.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-4">
        <h3 className="text-white font-semibold text-lg drop-shadow-md">{wallpaper.title}</h3>
      </div>
    </Link>
  );
}
