import React, { useState } from 'react';
import WallpaperCard from '../components/WallpaperCard';
import { WALLPAPERS } from '../constants';

const SearchIcon = () => (
    <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);


export default function HomePage() {
    const [activeTab, setActiveTab] = useState('Popular');
    const tabs = ['Popular', 'Trending', 'Newest'];
    
    return (
        <div className="space-y-16">
            {/* Hero Section */}
            <div className="text-center py-20 md:py-32 relative overflow-hidden rounded-2xl bg-secondary-dark">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/20 via-primary-dark to-primary-dark opacity-50"></div>
                <div className="absolute -top-1/2 -left-1/4 w-full h-full bg-primary-accent/10 rounded-full filter blur-3xl animate-pulse"></div>
                 <div className="absolute -bottom-1/2 -right-1/4 w-1/2 h-1/2 bg-primary-accent/10 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>

                <div className="relative z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
                        Find Your Next Wallpaper
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
                        High-resolution wallpapers uploaded by a creative community.
                    </p>
                    <div className="max-w-lg mx-auto relative">
                        <input
                            type="text"
                            placeholder="Search for wallpapers..."
                            className="w-full py-3 pl-12 pr-28 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-accent focus:border-transparent transition-all duration-300"
                        />
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <SearchIcon />
                        </div>
                        <button className="absolute inset-y-0 right-0 m-1.5 bg-primary-accent hover:bg-primary-accent-hover text-white font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary-accent/30">
                            Search
                        </button>
                    </div>
                </div>
            </div>

            {/* Wallpapers Section */}
            <div>
                <div className="flex items-center space-x-2 md:space-x-4 border-b border-gray-700 mb-8">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-3 px-4 text-sm md:text-base font-semibold transition-colors duration-300 ${activeTab === tab ? 'text-primary-accent border-b-2 border-primary-accent' : 'text-gray-400 hover:text-white'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                    {WALLPAPERS.map(wallpaper => (
                        // Fix: Wrap WallpaperCard in React.Fragment and move the key to it to resolve TypeScript error.
                        <React.Fragment key={wallpaper.id}>
                            <WallpaperCard wallpaper={wallpaper} />
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
}