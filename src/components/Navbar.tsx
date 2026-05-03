import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Coffee } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    setIsLoggedIn(!!sessionStorage.getItem('member'));
  }, [location.pathname]);

  const handleLogout = () => {
    sessionStorage.removeItem('member');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <nav id="navbar" className="h-16 flex items-center justify-between px-8 bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 coffee-accent-bg rounded-xl flex items-center justify-center shadow-lg shadow-amber-900/20">
          <Coffee className="w-5 h-5 text-white" />
        </div>

        <h1 className="font-bold text-xl tracking-tight text-coffee-text">
          Uncle Joe&apos;s <span className="coffee-accent-text">Coffee</span>
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <Link to="/" className={`text-sm font-semibold ${isActive('/') ? 'coffee-accent-text' : 'text-gray-400 hover:text-gray-800'}`}>
          Home
        </Link>

        <Link to="/menu" className={`text-sm font-semibold ${isActive('/menu') ? 'coffee-accent-text' : 'text-gray-400 hover:text-gray-800'}`}>
          Menu
        </Link>

        <Link to="/locations" className={`text-sm font-semibold ${isActive('/locations') ? 'coffee-accent-text' : 'text-gray-400 hover:text-gray-800'}`}>
          Locations
        </Link>

        {!isLoggedIn ? (
          <Link to="/login" className={`text-sm font-semibold ${isActive('/login') ? 'coffee-accent-text' : 'text-gray-400 hover:text-gray-800'}`}>
            Log In
          </Link>
        ) : (
          <>
            <Link to="/dashboard" className={`text-sm font-semibold ${isActive('/dashboard') ? 'coffee-accent-text' : 'text-gray-400 hover:text-gray-800'}`}>
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="text-sm font-semibold text-gray-400 hover:text-gray-800"
            >
              Log Out
            </button>
          </>
        )}
      </div>
    </nav>
  );
}