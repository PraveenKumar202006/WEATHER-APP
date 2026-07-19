import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

export default function WeatherSearch({ onSearch, isLoading }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto mb-8 animate-fade-in">
      <div className="relative flex items-center gap-2 p-1.5 bg-white/10 dark:bg-slate-900/35 border border-white/20 dark:border-white/10 rounded-2xl shadow-xl backdrop-blur-md focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-transparent transition-all">
        <div className="flex items-center flex-grow pl-3">
          <MapPin className="w-5 h-5 text-white/50 mr-2 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search city (e.g. London, New York)..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-transparent border-none text-white placeholder-white/40 focus:outline-none text-base md:text-lg"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !city.trim()}
          className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-indigo-500/20 active:scale-[0.98] transition-all flex-shrink-0"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
