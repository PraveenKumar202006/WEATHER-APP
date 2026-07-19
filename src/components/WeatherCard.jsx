import React from 'react';
import {
  Wind,
  Droplets,
  Thermometer,
  Gauge,
  Sun,
  Sunset,
  Sunrise,
  CloudRain,
  Cloud,
  CloudLightning,
  CloudSnow,
  CloudDrizzle,
  CloudFog,
  Compass,
} from 'lucide-react';

export default function WeatherCard({ weatherData }) {
  if (!weatherData) return null;

  const {
    name,
    sys: { country, sunrise, sunset },
    main: { temp, feels_like, temp_min, temp_max, humidity, pressure },
    weather: [details],
    wind: { speed, deg },
  } = weatherData;

  // Format Unix timestamp to local time string
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Get current date string
  const formatDate = () => {
    return new Date().toLocaleDateString([], {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
  };

  // Map OpenWeather weather conditions to appropriate Lucide React icons
  const getWeatherIcon = (main) => {
    const iconClass = "w-20 h-20 text-white animate-pulse";
    switch (main) {
      case 'Clear':
        return <Sun className={`${iconClass} text-amber-400`} />;
      case 'Rain':
        return <CloudRain className={`${iconClass} text-blue-400`} />;
      case 'Clouds':
        return <Cloud className={`${iconClass} text-slate-300`} />;
      case 'Thunderstorm':
        return <CloudLightning className={`${iconClass} text-yellow-400`} />;
      case 'Snow':
        return <CloudSnow className={`${iconClass} text-sky-200`} />;
      case 'Drizzle':
        return <CloudDrizzle className={`${iconClass} text-blue-300`} />;
      case 'Mist':
      case 'Smoke':
      case 'Haze':
      case 'Dust':
      case 'Fog':
      case 'Sand':
      case 'Ash':
      case 'Squall':
      case 'Tornado':
        return <CloudFog className={`${iconClass} text-slate-400`} />;
      default:
        return <Sun className={`${iconClass} text-amber-400`} />;
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto backdrop-blur-xl bg-white/10 dark:bg-slate-950/25 border border-white/20 dark:border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-500">
      
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <span className="inline-block px-3 py-1 bg-white/10 dark:bg-white/5 rounded-full text-xs font-semibold tracking-wider text-slate-200 mb-2 uppercase">
            Current Weather
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {name}, <span className="text-blue-300">{country}</span>
          </h2>
          <p className="text-slate-300 text-sm mt-1">{formatDate()}</p>
        </div>

        {/* Temperature & Large Icon */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <h1 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter">
              {Math.round(temp)}°C
            </h1>
            <p className="text-slate-200 font-medium capitalize text-sm mt-1">
              {details.description}
            </p>
          </div>
          <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
            {getWeatherIcon(details.main)}
          </div>
        </div>
      </div>

      <hr className="border-white/10 my-6" />

      {/* Grid of Weather Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Feels Like */}
        <div className="flex items-center gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all duration-300 group">
          <div className="p-2.5 bg-orange-500/20 border border-orange-500/20 rounded-xl text-orange-400 group-hover:scale-110 transition-transform">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Feels Like</p>
            <p className="text-base font-bold text-white">{Math.round(feels_like)}°C</p>
          </div>
        </div>

        {/* Humidity */}
        <div className="flex items-center gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all duration-300 group">
          <div className="p-2.5 bg-blue-500/20 border border-blue-500/20 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Humidity</p>
            <p className="text-base font-bold text-white">{humidity}%</p>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="flex items-center gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all duration-300 group">
          <div className="p-2.5 bg-emerald-500/20 border border-emerald-500/20 rounded-xl text-emerald-400 group-hover:scale-110 transition-transform">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Wind</p>
            <p className="text-base font-bold text-white">{speed} m/s</p>
          </div>
        </div>

        {/* Pressure */}
        <div className="flex items-center gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all duration-300 group">
          <div className="p-2.5 bg-purple-500/20 border border-purple-500/20 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Pressure</p>
            <p className="text-base font-bold text-white">{pressure} hPa</p>
          </div>
        </div>
      </div>

      {/* Sub Info Row (Sunrise, Sunset, Temp bounds) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        
        {/* Sunrise */}
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-2">
            <Sunrise className="w-4 h-4 text-amber-300" />
            <span className="text-xs text-slate-400 font-medium">Sunrise</span>
          </div>
          <span className="text-sm font-semibold text-white">{formatTime(sunrise)}</span>
        </div>

        {/* Sunset */}
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-2">
            <Sunset className="w-4 h-4 text-indigo-300" />
            <span className="text-xs text-slate-400 font-medium">Sunset</span>
          </div>
          <span className="text-sm font-semibold text-white">{formatTime(sunset)}</span>
        </div>

        {/* Min / Max Temp */}
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-rose-300" />
            <span className="text-xs text-slate-400 font-medium">Min / Max</span>
          </div>
          <span className="text-sm font-semibold text-white">
            {Math.round(temp_min)}° / {Math.round(temp_max)}°
          </span>
        </div>

      </div>

    </div>
  );
}
