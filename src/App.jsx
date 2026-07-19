import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Settings, CloudSun, AlertCircle, RefreshCw, Key, HelpCircle } from 'lucide-react';
import WeatherSearch from './components/WeatherSearch';
import WeatherCard from './components/WeatherCard';
import ApiKeyModal from './components/ApiKeyModal';

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openweather_api_key') || '');
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem('weather_search_history');
    return saved ? JSON.parse(saved) : ['London', 'Tokyo', 'Paris'];
  });

  // Prompt the user to enter their API key if not present on mount
  useEffect(() => {
    if (!apiKey) {
      setIsApiModalOpen(true);
    } else {
      // Load the last searched city or default
      const lastCity = localStorage.getItem('last_searched_city') || 'London';
      fetchWeather(lastCity);
    }
  }, [apiKey]);

  const saveApiKey = (key) => {
    localStorage.setItem('openweather_api_key', key);
    setApiKey(key);
    setError(null);
  };

  const clearApiKey = () => {
    localStorage.removeItem('openweather_api_key');
    setApiKey('');
    setWeatherData(null);
    setError('API key cleared. Please configure an API key to fetch weather data.');
  };

  const fetchWeather = async (cityName) => {
    if (!apiKey) {
      setError('Please configure your OpenWeatherMap API key first.');
      setIsApiModalOpen(true);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&units=metric&appid=${apiKey}`;
      const response = await axios.get(url);
      
      setWeatherData(response.data);
      localStorage.setItem('last_searched_city', cityName);
      
      // Update search history
      setSearchHistory((prev) => {
        const filtered = prev.filter((item) => item.toLowerCase() !== cityName.toLowerCase());
        const updated = [cityName, ...filtered].slice(0, 5);
        localStorage.setItem('weather_search_history', JSON.stringify(updated));
        return updated;
      });
    } catch (err) {
      console.error(err);
      if (err.response) {
        if (err.response.status === 401) {
          setError('Invalid API key. Please check your API configuration.');
        } else if (err.response.status === 404) {
          setError(`City "${cityName}" not found. Please verify the name.`);
        } else {
          setError(`Failed to fetch weather: ${err.response.data.message || err.message}`);
        }
      } else if (err.request) {
        setError('Network error. Please verify your internet connection.');
      } else {
        setError(`An unexpected error occurred: ${err.message}`);
      }
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Determine background gradient class based on current weather condition
  const getBackgroundGradient = () => {
    if (!weatherData) return 'from-slate-900 via-indigo-950 to-slate-900';
    const mainCondition = weatherData.weather[0].main;

    switch (mainCondition) {
      case 'Clear':
        return 'from-amber-600 via-orange-700 to-slate-900';
      case 'Rain':
      case 'Drizzle':
        return 'from-slate-700 via-blue-900 to-neutral-950';
      case 'Clouds':
        return 'from-slate-600 via-slate-800 to-zinc-950';
      case 'Thunderstorm':
        return 'from-zinc-900 via-purple-950 to-slate-950';
      case 'Snow':
        return 'from-sky-700 via-indigo-900 to-neutral-950';
      case 'Mist':
      case 'Smoke':
      case 'Haze':
      case 'Dust':
      case 'Fog':
      case 'Sand':
      case 'Ash':
      case 'Squall':
      case 'Tornado':
        return 'from-slate-500 via-neutral-700 to-neutral-950';
      default:
        return 'from-indigo-600 via-slate-900 to-zinc-950';
    }
  };

  return (
    <div className={`min-h-screen w-full flex flex-col transition-all duration-1000 bg-gradient-to-br ${getBackgroundGradient()} text-slate-100 font-sans`}>
      
      {/* Header bar */}
      <header className="w-full max-w-7xl mx-auto px-4 py-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md">
            <CloudSun className="w-8 h-8 text-blue-300 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-white m-0">
              AERO<span className="text-blue-400">CAST</span>
            </h1>
            <p className="text-[10px] text-slate-400 tracking-widest uppercase m-0 leading-none">
              Premium Weather Report
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {apiKey && (
            <button
              onClick={() => {
                const currentCity = weatherData ? weatherData.name : 'London';
                fetchWeather(currentCity);
              }}
              title="Refresh weather"
              className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-white/80 hover:text-white"
            >
              <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          )}
          <button
            onClick={() => setIsApiModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all text-sm font-semibold text-white backdrop-blur-md"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-grow w-full max-w-4xl mx-auto px-4 py-12 flex flex-col justify-center">
        
        {/* Weather Search */}
        <WeatherSearch onSearch={fetchWeather} isLoading={isLoading} />

        {/* Search History Chips */}
        {apiKey && searchHistory.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 animate-fade-in">
            <span className="text-xs text-slate-400 font-medium mr-1">Recent:</span>
            {searchHistory.map((cityItem, idx) => (
              <button
                key={idx}
                onClick={() => fetchWeather(cityItem)}
                className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-xs font-medium text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                {cityItem}
              </button>
            ))}
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="flex items-start gap-3 p-4 bg-rose-500/15 border border-rose-500/25 rounded-2xl text-rose-300 text-sm max-w-lg mx-auto w-full mb-8 animate-in fade-in zoom-in duration-200">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="flex-grow">
              <h4 className="font-semibold text-rose-200 mb-0.5">Error Occurred</h4>
              <p>{error}</p>
              {error.includes('API key') && (
                <button
                  onClick={() => setIsApiModalOpen(true)}
                  className="mt-2 text-xs font-bold text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  Configure API Key <Key className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Weather Card / Empty State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-12 h-12 border-4 border-white/20 border-t-blue-400 rounded-full animate-spin" />
            <p className="text-slate-400 text-sm">Gathering atmosphere data...</p>
          </div>
        ) : weatherData ? (
          <WeatherCard weatherData={weatherData} />
        ) : !error ? (
          <div className="text-center py-12 px-6 max-w-md mx-auto backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl animate-in fade-in duration-500">
            <CloudSun className="w-16 h-16 text-slate-400 mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-white mb-2">No Weather Data Loaded</h3>
            <p className="text-sm text-slate-400 mb-6">
              Configure your API key and search for a city to inspect details of the skies.
            </p>
            {!apiKey && (
              <button
                onClick={() => setIsApiModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-2xl transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]"
              >
                Configure API Key
              </button>
            )}
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="w-full text-center py-6 text-slate-500 text-xs border-t border-white/5 mt-12 bg-black/10">
        <p>© 2026 AeroCast. Built with React & Tailwind CSS.</p>
        <p className="mt-1 text-[10px]">Data provided by OpenWeatherMap API.</p>
      </footer>

      {/* API Key configuration modal */}
      <ApiKeyModal
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        onSave={saveApiKey}
        currentKey={apiKey}
      />
    </div>
  );
}
