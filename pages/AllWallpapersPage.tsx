import React, { useState, useEffect, useRef } from "react";
import { LayoutGrid } from "../components/ui/layout-grid";

// Wallpaper data with reliable Picsum images
const wallpaperTemplates = [
  {
    title: "House in the woods",
    description: "A serene and tranquil retreat, this house in the woods offers a peaceful escape from the hustle and bustle of city life.",
    imageId: 1,
    className: "md:col-span-2"
  },
  {
    title: "House above the clouds",
    description: "Perched high above the world, this house offers breathtaking views and a unique living experience.",
    imageId: 2,
    className: "col-span-1"
  },
  {
    title: "Greens all over",
    description: "A house surrounded by greenery and nature's beauty. It's the perfect place to relax, unwind, and enjoy life.",
    imageId: 3,
    className: "col-span-1"
  },
  {
    title: "Rivers are serene",
    description: "A house by the river is a place of peace and tranquility. It's the perfect place to relax, unwind, and enjoy life.",
    imageId: 4,
    className: "md:col-span-2"
  },
  {
    title: "Mountain peaks",
    description: "Majestic mountain peaks reaching towards the sky, offering stunning views and fresh mountain air.",
    imageId: 5,
    className: "col-span-1"
  },
  {
    title: "Ocean waves",
    description: "The rhythmic sound of ocean waves creates a peaceful atmosphere perfect for relaxation and meditation.",
    imageId: 6,
    className: "md:col-span-2"
  },
  {
    title: "Desert sunset",
    description: "Golden hour in the desert creates magical colors and shadows across the endless dunes.",
    imageId: 7,
    className: "col-span-1"
  },
  {
    title: "City lights",
    description: "Urban landscape illuminated at night, showcasing the vibrant energy of city life.",
    imageId: 8,
    className: "col-span-1"
  },
  {
    title: "Forest path",
    description: "A winding path through ancient trees, inviting you to explore nature's wonders.",
    imageId: 9,
    className: "md:col-span-2"
  },
  {
    title: "Northern lights",
    description: "Dancing auroras paint the night sky with ethereal colors and magical beauty.",
    imageId: 10,
    className: "col-span-1"
  },
  {
    title: "Tropical paradise",
    description: "Crystal clear waters and white sandy beaches create the perfect tropical getaway.",
    imageId: 11,
    className: "col-span-1"
  },
  {
    title: "Autumn colors",
    description: "Fall foliage transforms the landscape into a vibrant tapestry of warm colors.",
    imageId: 12,
    className: "md:col-span-2"
  },
  {
    title: "Starry night",
    description: "Countless stars illuminate the night sky, revealing the vastness of the universe.",
    imageId: 13,
    className: "col-span-1"
  },
  {
    title: "Cherry blossoms",
    description: "Delicate pink petals create a dreamy atmosphere during spring's most beautiful season.",
    imageId: 14,
    className: "md:col-span-2"
  },
  {
    title: "Snowy mountains",
    description: "Snow-capped peaks stand majestically against clear blue skies.",
    imageId: 15,
    className: "col-span-1"
  },
  {
    title: "Sunset beach",
    description: "Golden hour at the beach creates perfect moments of peace and reflection.",
    imageId: 16,
    className: "col-span-1"
  }
];

// Generate wallpapers with varying heights (Pinterest style)
const generateWallpapers = (startId: number, count: number) => {
  // Different aspect ratios for variety
  const aspectRatios = [
    { width: 400, height: 300 },   // 4:3 landscape
    { width: 400, height: 500 },   // portrait
    { width: 400, height: 600 },   // tall portrait
    { width: 400, height: 250 },   // wide landscape
    { width: 400, height: 400 },   // square
    { width: 400, height: 550 },   // medium portrait
    { width: 400, height: 350 },   // medium landscape
    { width: 400, height: 700 },   // very tall
  ];
  
  return Array.from({ length: count }, (_, i) => {
    const index = (startId - 1 + i) % wallpaperTemplates.length;
    const wallpaper = wallpaperTemplates[index];
    const uniqueId = startId + i;
    
    // Use different aspect ratios for variety
    const aspectRatio = aspectRatios[uniqueId % aspectRatios.length];
    const imageNumber = ((uniqueId - 1) % 100) + 1;
    
    return {
      id: uniqueId,
      title: wallpaper.title,
      content: (
        <div>
          <p className="font-bold md:text-4xl text-xl text-white">{wallpaper.title}</p>
          <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
            {wallpaper.description}
          </p>
        </div>
      ),
      className: wallpaper.className,
      // Picsum Photos with varying dimensions for Pinterest effect
      thumbnail: `https://picsum.photos/seed/${imageNumber}/${aspectRatio.width}/${aspectRatio.height}`
    };
  });
};

export default function AllWallpapersPage() {
  const [cards, setCards] = useState(() => generateWallpapers(1, 8));
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef(null);

  const loadMore = () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const newCards = generateWallpapers(cards.length + 1, 8);
      setCards((prev) => [...prev, ...newCards]);
      setLoading(false);
      
      // Stop loading after 48 items (3 full cycles)
      if (cards.length >= 48) {
        setHasMore(false);
      }
    }, 800);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [loading, hasMore, cards.length]);

  return (
    <div className="min-h-screen w-full py-2">
      {/* <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
          Explore All Wallpapers
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-400">
          Browse our collection with infinite scroll
        </p>
      </div> */}

      <LayoutGrid cards={cards} />

      {/* Loading indicator */}
      {loading && (
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-accent"></div>
        </div>
      )}

      {/* Intersection observer target */}
      <div ref={observerTarget} className="h-10" />

      {/* End message */}
      {!hasMore && (
        <div className="text-center py-10">
          <p className="text-gray-400 text-lg">You've reached the end! 🎉</p>
        </div>
      )}
    </div>
  );
}
