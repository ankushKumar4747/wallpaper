import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

type Card = {
  id: number;
  content: JSX.Element | React.ReactNode | string;
  className: string;
  thumbnail: string;
  title?: string;
};

export const LayoutGrid = ({ cards }: { cards: Card[] }) => {
  const navigate = useNavigate();
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  const handleClick = (cardId: number) => {
    navigate(`/wallpaper/${cardId}`);
  };

  const handleImageLoad = (cardId: number) => {
    setLoadedImages((prev) => new Set(prev).add(cardId));
  };

  return (
    <div className="w-full p-10 max-w-7xl mx-auto relative">
      {/* Pinterest-style masonry layout */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
        {cards.map((card) => (
          <div key={card.id} className="mb-4 break-inside-avoid group">
            <motion.div
              onClick={() => handleClick(card.id)}
              className="relative w-full overflow-hidden rounded-xl cursor-pointer bg-gray-800"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {/* Skeleton loader */}
              {!loadedImages.has(card.id) && (
                <div className="absolute inset-0 bg-gray-800 animate-pulse rounded-xl" />
              )}
              
              <motion.img
                src={card.thumbnail}
                alt="wallpaper"
                className="w-full h-auto rounded-xl block"
                loading="lazy"
                decoding="async"
                onLoad={() => handleImageLoad(card.id)}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{ 
                  opacity: loadedImages.has(card.id) ? 1 : 0,
                  transition: 'opacity 0.3s ease-in-out'
                }}
              />
              
              {/* Title overlay on hover */}
              {card.title && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-10">
                  <p className="text-white font-bold text-base md:text-lg">
                    {card.title}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};
