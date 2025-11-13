import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../App';

const LogoIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default function Header() {
    const { isAdmin } = useAuth();
    
    return (
        <header className="bg-secondary-dark/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-8">
                        <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
                            <LogoIcon />
                            <span>WallpaperHub</span>
                        </Link>
                        <nav className="hidden md:flex items-center space-x-6">
                            <NavLink to="/" className={({ isActive }) => `text-gray-300 hover:text-white transition-colors ${isActive ? 'text-primary-accent' : ''}`}>
                                Home
                            </NavLink>
                            <NavLink to="/wallpapers" className={({ isActive }) => `text-gray-300 hover:text-white transition-colors ${isActive ? 'text-primary-accent' : ''}`}>
                                Browse
                            </NavLink>
                            <NavLink to="/categories" className={({ isActive }) => `text-gray-300 hover:text-white transition-colors ${isActive ? 'text-primary-accent' : ''}`}>
                                Categories
                            </NavLink>
                        </nav>
                    </div>
                    <div className="flex items-center space-x-4">
                        {isAdmin ? (
                             <Link to="/admin/upload" className="bg-primary-accent hover:bg-primary-accent-hover text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 shadow-lg shadow-primary-accent/30 hover:shadow-glow-purple">
                                Upload
                            </Link>
                        ) : (
                             <Link to="/admin/login" className="border border-primary-accent text-primary-accent font-bold py-2 px-4 rounded-lg hover:bg-primary-accent hover:text-white transition-all duration-300 hover:shadow-glow-purple-light">
                                Admin Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
