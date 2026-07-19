import React, { useState } from 'react';
import { Key, ExternalLink, ShieldCheck, X } from 'lucide-react';

export default function ApiKeyModal({ isOpen, onClose, onSave, currentKey }) {
  const [apiKey, setApiKey] = useState(currentKey || '');
  const [showNotification, setShowNotification] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (apiKey.trim()) {
      onSave(apiKey.trim());
      setShowNotification(true);
      setTimeout(() => {
        setShowNotification(false);
        onClose();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md transition-all duration-300">
      <div className="relative w-full max-w-md p-6 bg-white/10 dark:bg-slate-950/40 border border-white/20 dark:border-white/10 rounded-3xl shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="p-4 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/30 text-white mb-4">
            <Key className="w-8 h-8" />
          </div>

          <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">API Configuration</h3>
          <p className="text-sm text-slate-300 mb-6">
            To view real-time weather information, configure an OpenWeatherMap API key.
          </p>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter OpenWeatherMap API Key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-4 py-3 pl-11 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
              <Key className="absolute left-4 top-3.5 w-4 h-4 text-white/40" />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all"
            >
              Save Configuration
            </button>
          </form>

          {showNotification && (
            <div className="flex items-center gap-2 mt-4 px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-emerald-400 text-sm animate-bounce">
              <ShieldCheck className="w-4 h-4" />
              <span>Key saved successfully!</span>
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-white/10 w-full">
            <a
              href="https://home.openweathermap.org/api_keys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              Get a free API key from OpenWeatherMap
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
