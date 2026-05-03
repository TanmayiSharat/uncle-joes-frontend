import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import LocationsPage from './components/LocationsPage';
import MenuPage from './components/MenuPage';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/Dashboard';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-coffee-bg flex flex-col font-sans text-coffee-text">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-gray-200 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">
              © 2026 Uncle Joe&apos;s Coffee Shop. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}