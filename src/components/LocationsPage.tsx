import { useState, useEffect } from 'react';
import { MapPin, Clock, Search, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

const API_BASE_URL = "https://uncle-joes-api-16192307652.us-central1.run.app";

interface Location {
  location_id?: number | string;
  id?: number | string;
  name?: string;
  city?: string;
  state?: string;
  address?: string;
  hours?: string | Record<string, string> | null;
}

export default function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const baseUrl = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
        const response = await fetch(`${baseUrl}/locations`);

        if (!response.ok) {
          throw new Error('Failed to fetch locations');
        }

        const data = await response.json();

        if (Array.isArray(data)) {
          setLocations(data);
        } else if (Array.isArray(data.locations)) {
          setLocations(data.locations);
        } else if (Array.isArray(data.stores)) {
          setLocations(data.stores);
        } else if (Array.isArray(data.items)) {
          setLocations(data.items);
        } else {
          setLocations([]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
  }, []);

  const safeLocations = Array.isArray(locations) ? locations : [];

  const filteredLocations = safeLocations.filter((loc) => {
    const name = loc.name ?? '';
    const city = loc.city ?? '';
    const state = loc.state ?? '';
    const address = loc.address ?? '';

    const search = searchTerm.toLowerCase();

    return (
      name.toLowerCase().includes(search) ||
      city.toLowerCase().includes(search) ||
      state.toLowerCase().includes(search) ||
      address.toLowerCase().includes(search)
    );
  });

  const formatHours = (hours: Location['hours']) => {
    if (!hours) {
      return 'Hours not available';
    }

    if (typeof hours === 'string') {
      return hours;
    }

    return Object.entries(hours)
      .map(([day, time]) => `${day}: ${time}`)
      .join('\n');
  };

  if (loading) {
    return (
      <div id="locations-loading" className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-amber-600 animate-spin" />
        <p className="mt-4 text-gray-600">Finding Joe&apos;s locations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div id="locations-error" className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />

        <h2 className="text-xl font-semibold text-gray-900">
          Oops! Something went wrong
        </h2>

        <p className="text-gray-600 mt-2 text-center">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 px-6 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div id="locations-page" className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-5 h-5 coffee-accent-text" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] coffee-accent-text">
            Uncle Joe&apos;s Locations
          </p>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
          Our Shops
        </h2>

        <p className="text-sm text-gray-500">
          Find the nearest Uncle Joe&apos;s and enjoy the best coffee in town.
        </p>
      </div>

      <div className="relative mb-10 max-w-md">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">
          Find a Shop
        </label>

        <div className="relative">
          <input
            type="text"
            placeholder="Filter by city, state, or address..."
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-4 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-[#6F4E37]/20 focus:border-[#6F4E37] outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <Search className="absolute right-3 top-2.5 text-gray-400 w-4 h-4" />
        </div>
      </div>

      <div className="mb-6 text-sm text-gray-500">
        Showing <span className="font-bold text-gray-700">{filteredLocations.length}</span> locations
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredLocations.length > 0 ? (
          filteredLocations.map((loc, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.03, 0.4) }}
              key={`${loc.location_id ?? loc.id ?? loc.address ?? index}`}
              id={`location-card-${index}`}
              className="p-5 rounded-xl border border-gray-100 bg-white hover:border-[#6F4E37]/30 transition-all shadow-sm group"
            >
              <div className="flex justify-between items-start gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-sm text-gray-800 group-hover:coffee-accent-text transition-colors">
                    {loc.name || `${loc.city || 'Unknown City'}, ${loc.state || 'Unknown State'}`}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    {loc.city || 'Unknown City'}, {loc.state || 'Unknown State'}
                  </p>
                </div>

                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  Open
                </span>
              </div>

              <div className="flex items-start gap-2 text-xs text-gray-500 leading-relaxed mb-4">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-gray-400" />
                <span>{loc.address || 'Address not available'}</span>
              </div>

              <div className="flex items-start gap-2 text-[10px] font-medium text-gray-400 pt-3 border-t border-gray-50">
                <Clock className="w-3 h-3 mt-0.5 shrink-0" />

                <span className="whitespace-pre-line leading-tight">
                  {formatHours(loc.hours)}
                </span>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-gray-500 text-sm bg-white rounded-2xl border border-gray-100">
            No locations found matching &quot;{searchTerm}&quot;
          </div>
        )}
      </div>
    </div>
  );
}