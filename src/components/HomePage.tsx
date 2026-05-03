import { Link } from 'react-router-dom';
import { Coffee, MapPin, Menu as MenuIcon } from 'lucide-react';

export default function HomePage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      <div className="mb-8 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-coffee-text text-sm font-bold shadow-sm">
        <Coffee className="w-4 h-4 coffee-accent-text" />
        Now Brewing
      </div>

      <h1 className="text-5xl md:text-6xl font-extrabold text-coffee-text mb-6 tracking-tight">
        Welcome to Uncle Joe&apos;s Coffee
      </h1>

      <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
        Browse our menu, find a nearby location, and log in to view your Coffee Club points and order history.
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link
          to="/menu"
          className="coffee-accent-bg text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-md"
        >
          <span className="inline-flex items-center gap-2">
            <MenuIcon className="w-5 h-5" />
            Explore Menu
          </span>
        </Link>

        <Link
          to="/locations"
          className="bg-white text-coffee-text border border-gray-200 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Find Locations
          </span>
        </Link>
      </div>
    </section>
  );
}