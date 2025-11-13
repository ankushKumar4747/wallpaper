
import React, { useState, createContext, useContext, PropsWithChildren } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import HomePage from './pages/HomePage';
import WallpaperDetailPage from './pages/WallpaperDetailPage';
import CategoryPage from './pages/CategoryPage';
import CategoriesPage from './pages/CategoriesPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminUploadPage from './pages/AdminUploadPage';
import AllWallpapersPage from './pages/AllWallpapersPage';
import Header from './components/Header';
import Footer from './components/Footer';
import DotGrid from './components/DotGrid';
import SnowflakeCursor from './components/SnowflakeCursor';

interface AuthContextType {
  isAdmin: boolean;
  login: (callback: VoidFunction) => void;
  logout: (callback: VoidFunction) => void;
}

const AuthContext = createContext<AuthContextType>(null!);

function AuthProvider({ children }: PropsWithChildren) {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  const login = (callback: VoidFunction) => {
    setIsAdmin(true);
    callback();
  };

  const logout = (callback: VoidFunction) => {
    setIsAdmin(false);
    callback();
  };

  const value = { isAdmin, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

function ProtectedRoute({ children }: PropsWithChildren) {
  const auth = useAuth();
  const location = useLocation();

  if (!auth.isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}


export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col relative">
          {/* Animated Dot Grid Background */}
          <div className="fixed inset-0 z-0">
            <DotGrid
              dotSize={3}
              gap={19}
              baseColor="#FFFFFF"
              activeColor="#3B00FF"
              proximity={180}
              shockRadius={350}
              shockStrength={10}
              resistance={750}
              returnDuration={1.5}
            />
          </div>
          
          {/* Snowflake Cursor Effect */}
          <SnowflakeCursor />
          
          <Header />
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/wallpapers" element={<AllWallpapersPage />} />
              <Route path="/wallpaper/:id" element={<WallpaperDetailPage />} />
              <Route path="/categories" element={<CategoryPage />} />
              <Route path="/category/:name" element={<CategoryPage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin/upload"
                element={
                  <ProtectedRoute>
                    <AdminUploadPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </AuthProvider>
  );
}