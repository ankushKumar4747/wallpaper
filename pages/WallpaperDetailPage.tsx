import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { WALLPAPERS } from '../constants';
import WallpaperCard from '../components/WallpaperCard';

const DownloadIcon = () => <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>;
const EyeIcon = () => <svg className="w-5 h-5 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>;

export default function WallpaperDetailPage() {
    const { id } = useParams();
    const wallpaper = WALLPAPERS.find(w => w.id === parseInt(id || '0'));

    if (!wallpaper) {
        return <div className="text-center py-20 text-xl">Wallpaper not found.</div>;
    }

    const similarWallpapers = WALLPAPERS.filter(w => w.category === wallpaper.category && w.id !== wallpaper.id).slice(0, 5);

    return (
        <div className="space-y-12">
            <div>
                <img src={wallpaper.imageUrl} alt={wallpaper.title} className="w-full h-auto max-h-[70vh] object-contain rounded-2xl shadow-2xl" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h1 className="text-4xl font-bold tracking-tight text-white">{wallpaper.title}</h1>
                    <div className="flex items-center space-x-4">
                        <img src={wallpaper.uploader.avatarUrl} alt={wallpaper.uploader.name} className="w-12 h-12 rounded-full" />
                        <div>
                            <p className="font-semibold text-lg">{wallpaper.uploader.name}</p>
                            <p className="text-sm text-gray-400">Digital Artist</p>
                        </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{wallpaper.description}</p>
                    
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Tags</h3>
                        <div className="flex flex-wrap gap-2">
                            {wallpaper.tags.map(tag => (
                                <span key={tag} className="bg-secondary-dark px-3 py-1 rounded-full text-sm text-gray-300">{tag}</span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                     <a href={wallpaper.imageUrl} download target="_blank" rel="noreferrer" className="w-full flex items-center justify-center bg-primary-accent hover:bg-primary-accent-hover text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg shadow-primary-accent/30 hover:shadow-glow-purple">
                        <DownloadIcon />
                        Download
                    </a>
                    <div className="bg-secondary-dark p-6 rounded-xl space-y-4">
                        <h3 className="text-lg font-semibold">Details</h3>
                        <div className="flex justify-between text-gray-300">
                            <span>Resolution</span>
                            <span className="font-medium">{wallpaper.resolution}</span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                            <span>Uploaded</span>
                            <span className="font-medium">{wallpaper.uploadedAt}</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-300">
                            <span>Views</span>
                            <span className="font-medium flex items-center"><EyeIcon /> {wallpaper.views.toLocaleString()}</span>
                        </div>
                         <div className="flex justify-between items-center text-gray-300">
                            <span>Downloads</span>
                            <span className="font-medium flex items-center"><DownloadIcon /> {wallpaper.downloads.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>

            {similarWallpapers.length > 0 && (
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold">More Like This</h2>
                        <Link 
                            to={`/category/${wallpaper.category}`}
                            className="flex items-center gap-2 bg-primary-accent hover:bg-primary-accent-hover text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
                        >
                            View All
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                        {similarWallpapers.map(w => (
                            // Fix: Wrap WallpaperCard in React.Fragment and move the key to it to resolve TypeScript error.
                            <React.Fragment key={w.id}>
                                <WallpaperCard wallpaper={w} />
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}