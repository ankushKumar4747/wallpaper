import React from 'react';
import { useParams } from 'react-router-dom';
import { WALLPAPERS, CATEGORIES } from '../constants';
import WallpaperCard from '../components/WallpaperCard';

const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080', '#FFFFFF', '#000000'];

export default function CategoryPage() {
    const { name } = useParams();
    const wallpapers = WALLPAPERS.filter(w => w.category.toLowerCase() === name?.toLowerCase());
    const categoryName = CATEGORIES.find(c => c.toLowerCase() === name?.toLowerCase()) || "Category";

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Filter Sidebar */}
            <aside className="w-full lg:w-1/4 xl:w-1/5">
                <div className="sticky top-24 p-6 bg-secondary-dark rounded-xl space-y-6">
                    <h2 className="text-2xl font-bold">Filters</h2>
                    <div>
                        <h3 className="font-semibold mb-3">Categories</h3>
                        <ul className="space-y-2">
                            {CATEGORIES.map(cat => (
                                <li key={cat}>
                                    <a href={`#/category/${cat.toLowerCase()}`} className={`hover:text-primary-accent transition-colors ${cat.toLowerCase() === name?.toLowerCase() ? 'text-primary-accent font-bold' : 'text-gray-300'}`}>
                                        {cat}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-3">Colors</h3>
                        <div className="flex flex-wrap gap-2">
                            {colors.map(color => (
                                <button key={color} style={{ backgroundColor: color }} className="w-8 h-8 rounded-full border-2 border-transparent hover:border-white focus:outline-none focus:border-primary-accent"></button>
                            ))}
                        </div>
                    </div>
                     <div>
                        <h3 className="font-semibold mb-3">Sort By</h3>
                        <select className="w-full bg-primary-dark border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-accent">
                            <option>Popularity</option>
                            <option>Newest</option>
                            <option>Most Views</option>
                        </select>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="w-full lg:w-3/4 xl:w-4/5">
                <h1 className="text-4xl font-bold mb-8">{categoryName} Wallpapers</h1>
                 <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {wallpapers.length > 0 ? (
                        wallpapers.map(wallpaper => (
                            // Fix: Wrap WallpaperCard in React.Fragment and move the key to it to resolve TypeScript error.
                            <React.Fragment key={wallpaper.id}>
                                <WallpaperCard wallpaper={wallpaper} />
                            </React.Fragment>
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-400 py-10">No wallpapers found in this category.</p>
                    )}
                </div>
                {wallpapers.length > 0 && (
                     <div className="text-center mt-12">
                        <button className="bg-secondary-dark hover:bg-primary-accent/20 border border-primary-accent text-primary-accent font-bold py-2 px-6 rounded-lg transition-all duration-300">
                            Load More
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}