import { Link, useLocation } from 'react-router-dom';
import { Coffee, MapPin, Menu as MenuIcon } from 'lucide-react';


export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav id="navbar" className="h-16 flex items-center justify-between px-8 bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 coffee-accent-bg rounded-xl flex items-center justify-center shadow-lg shadow-amber-900/20">
          <Coffee className="w-5 h-5 text-white" />
        </div>
        <h1 className="font-bold text-xl tracking-tight text-coffee-text">
          Uncle Joe's <span className="coffee-accent-text">Coffee</span>
        </h1>
      </div>
      
      <div className="flex items-center gap-8">
        <div className="flex gap-6">
          <Link 
            to="/menu" 
            className={`text-sm font-semibold transition-all pb-1 translate-y-0.5 ${
              isActive('/menu') 
                ? 'coffee-accent-text border-b-2 border-[#6F4E37]' 
                : 'text-gray-400 hover:text-gray-800'
            }`}
          >
            Menu
          </Link>
          <Link 
            to="/locations" 
            className={`text-sm font-semibold transition-all pb-1 translate-y-0.5 ${
              isActive('/locations') 
                ? 'coffee-accent-text border-b-2 border-[#6F4E37]' 
                : 'text-gray-400 hover:text-gray-800'
            }`}
          >
            Locations
          </Link>
        </div>
        <div className="h-8 w-[1px] bg-gray-200 mx-2 hidden sm:block"></div>
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
            <span className="text-[10px] font-bold text-gray-400">G</span>
          </div>
          <span className="text-xs font-medium text-gray-500">Guest</span>
        </div>
      </div>
    </nav>
  );
}
