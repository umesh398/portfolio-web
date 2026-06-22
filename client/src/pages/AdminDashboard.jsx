import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, MessageSquare, FolderGit2, Code2 } from 'lucide-react';

const AdminDashboard = () => {
  const { isAuthenticated, loading, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, loading, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  if (loading || !isAuthenticated) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-surface-900 flex pt-20">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-white/10 hidden md:flex flex-col h-[calc(100vh-80px)] fixed">
        <div className="p-6">
          <h2 className="text-2xl font-heading font-bold text-white mb-8">Dashboard</h2>
          
          <nav className="space-y-2 flex-grow">
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-600/20 text-primary-400 font-medium">
              <LayoutDashboard size={18} /> Overview
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-colors font-medium">
              <MessageSquare size={18} /> Messages
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-colors font-medium">
              <FolderGit2 size={18} /> Projects
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-colors font-medium">
              <Code2 size={18} /> Skills
            </a>
          </nav>
        </div>

        <div className="p-6 mt-auto">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 w-full transition-colors font-medium"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content (Placeholder for now) */}
      <main className="flex-1 md:ml-64 p-8 lg:p-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-heading font-bold text-white mb-8">Welcome back, Admin</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="glass p-6 rounded-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <MessageSquare size={64} />
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-2">Total Messages</h3>
              <p className="text-4xl font-bold text-white">12</p>
            </div>
            <div className="glass p-6 rounded-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <FolderGit2 size={64} />
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-2">Active Projects</h3>
              <p className="text-4xl font-bold text-white">4</p>
            </div>
            <div className="glass p-6 rounded-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Code2 size={64} />
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-2">Skills Listed</h3>
              <p className="text-4xl font-bold text-white">14</p>
            </div>
          </div>

          <div className="glass p-8 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold text-white mb-6">Recent Messages</h3>
            <div className="text-center py-12 text-gray-500">
              <p>Backend API integration is pending. Data will be populated here.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
