import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, Inbox, Calendar, Mail, User, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const [messages, setMessages] = useState([]);
  const navigate = useNavigate();

  const loadMessages = () => {
    try {
      const savedMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
      savedMessages.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
      setMessages(savedMessages);
    } catch (e) {
      console.error("Error loading messages", e);
      setMessages([]);
    }
  };

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin');
      return;
    }

    // Initial load
    loadMessages();

    // Auto-update if messages are added in another tab
    const handleStorageChange = (e) => {
      if (e.key === 'contact_messages') {
        loadMessages();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin');
  };

  const handleDeleteAll = () => {
    if (window.confirm("Are you sure you want to delete all messages? This cannot be undone.")) {
      localStorage.removeItem('contact_messages');
      setMessages([]);
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'Unknown Date';
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return 'Unknown Date';
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'Unknown Date';
    }
  };

  return (
    <div className="min-h-screen relative z-10 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <div className="p-3 bg-red-500/10 rounded-xl text-red-500">
              <Inbox className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-100">Admin Dashboard</h1>
              <p className="text-sm text-slate-400">Manage your contact submissions</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center sm:justify-end gap-4 mt-4 md:mt-0">
             <a href="/" className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-lg transition-colors border border-slate-700">
               View Site
             </a>
            <button
              onClick={loadMessages}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-lg transition-colors border border-slate-700"
            >
              Refresh
            </button>
            <button
              onClick={handleDeleteAll}
              disabled={messages.length === 0}
              className="flex items-center gap-2 px-6 py-2 bg-slate-800 hover:bg-red-500/20 text-red-500 font-medium rounded-lg transition-colors border border-slate-700 hover:border-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl overflow-hidden"
        >
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-200">Recent Messages</h2>
            <span className="bg-red-500/20 text-red-400 py-1 px-3 rounded-full text-xs font-medium border border-red-500/30">
              {messages.length} Total
            </span>
          </div>

          {messages.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <Inbox className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No messages received yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/50 border-b border-slate-800 text-sm font-medium text-slate-400 uppercase tracking-wider">
                    <th className="p-4 pl-6">Contact Info</th>
                    <th className="p-4">Message</th>
                    <th className="p-4 pr-6 w-48">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {messages.map((msg) => (
                    <tr key={msg.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="p-4 pl-6 align-top">
                        <div className="flex items-center gap-3 mb-1">
                          <User className="w-4 h-4 text-red-500" />
                          <span className="font-semibold text-slate-200">{msg.name}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-400">
                          <Mail className="w-4 h-4" />
                          <a href={`mailto:${msg.email}`} className="hover:text-red-400 transition-colors">
                            {msg.email}
                          </a>
                        </div>
                      </td>
                      <td className="p-4 align-top">
                        <p className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed max-w-2xl">
                          {msg.message}
                        </p>
                      </td>
                      <td className="p-4 pr-6 align-top text-sm text-slate-400">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-slate-500" />
                          <span>{formatDate(msg.date)}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
