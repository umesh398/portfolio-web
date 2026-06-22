import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col relative font-body text-white bg-surface-900 overflow-x-hidden selection:bg-primary-600 selection:text-white">
        <CustomCursor />
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#0a0a1a',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
          }
        }} />
        
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <main className="flex-grow">
                <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
                  <Home />
                </Suspense>
              </main>
              <Footer />
            </>
          } />
          <Route path="/admin/login" element={
            <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
              <AdminLogin />
            </Suspense>
          } />
          <Route path="/admin/dashboard" element={
            <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
              <AdminDashboard />
            </Suspense>
          } />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
