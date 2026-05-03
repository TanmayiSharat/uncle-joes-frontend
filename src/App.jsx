/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from "./components/HomePage";
import Navbar from './components/Navbar';
import LocationsPage from './components/LocationsPage';
import MenuPage from './components/MenuPage';

function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-center">
      <div className="mb-8 inline-flex items-center gap-2 bg-natural-cream px-4 py-2 rounded-full text-natural-brown text-sm font-bold tracking-widest uppercase shadow-sm">
        <span className="w-2 h-2 rounded-full bg-natural-brown animate-pulse"></span>
        Now Brewing
      </div>
      <h1 className="text-5xl md:text-6xl font-extrabold text-natural-ink mb-6 tracking-tight">
        Uncle Joe's Coffee Shop
      </h1>
      <p className="text-lg text-natural-sand mb-12 max-w-xl mx-auto leading-relaxed">
        Experience the warmth of artisanal beans and the peace of natural tones. 
        Your perfect cup is waiting in our sanctuary of flavor.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link 
          to="/menu" 
          className="bg-natural-brown text-white px-10 py-4 rounded-xl font-bold hover:bg-natural-ink transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          Explore Menu
        </Link>
        <Link 
          to="/locations" 
          className="bg-white text-natural-brown border border-natural-tan px-10 py-4 rounded-xl font-bold hover:bg-natural-cream transition-all hover:-translate-y-0.5 active:translate-y-0"
        >
          Our Locations
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-natural-bg flex flex-col font-sans text-natural-ink selection:bg-natural-tan selection:text-natural-ink">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/menu" element={<MenuPage />} />
          </Routes>
        </main>
        <footer className="bg-white border-t border-natural-cream py-10 px-6 mt-20">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-natural-taupe text-xs font-bold uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} Uncle Joe's Coffee Shop</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-natural-brown transition-colors">Privacy</a>
              <a href="#" className="hover:text-natural-brown transition-colors">Terms</a>
              <a href="#" className="hover:text-natural-brown transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}


