import { useState, useEffect } from 'react';
import { Coffee, Loader2, AlertCircle, TrendingUp } from 'lucide-react';
const API_BASE_URL = "https://uncle-joes-api-16192307652.us-central1.run.app";import { motion } from 'motion/react';

interface MenuItem {
  name: string;
  category: string;
  size: string;
  calories: number;
  price: number;
}

export default function MenuPage() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const baseUrl = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
        const response = await fetch(`${baseUrl}/menu`);
        if (!response.ok) throw new Error('Failed to fetch menu data');
        const data = await response.json();
        setMenu(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  // Group items by category
  const categories = menu.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  if (loading) {
    return (
      <div id="menu-loading" className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-amber-600 animate-spin" />
        <p className="mt-4 text-gray-600">Brewing the menu...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div id="menu-error" className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900">Oops! We couldn't load the menu</h2>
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
    <div id="menu-page" className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Handcrafted Menu</h2>
        <p className="text-sm text-gray-500 hidden sm:block">
          Explore our <span className="font-bold text-gray-700">Signature Collection</span>
        </p>
      </div>

      <div className="space-y-10">
        {Object.entries(categories).map(([category, items], catIndex) => (
          <section key={category} id={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] coffee-accent-text">
                {category}
              </h3>
              <div className="flex-1 h-[1px] bg-gray-100"></div>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {(items as MenuItem[]).map((item, itemIndex) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: catIndex * 0.1 + itemIndex * 0.05 }}
                  key={`${item.name}-${itemIndex}`}
                  className="glass-card p-4 rounded-2xl flex justify-between items-center group hover:border-[#6F4E37]/30 transition-all shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <h4 className="font-bold text-gray-800 group-hover:coffee-accent-text transition-colors">
                        {item.name}
                      </h4>
                      <div className="flex gap-2 text-[10px] text-gray-400 mt-1">
                        <span className="bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">{item.size}</span>
                        <span>•</span>
                        <span>{item.calories} Cal</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">
                      ${item.price.toFixed(2)}
                    </div>
                    <button className="mt-1 text-[10px] font-bold coffee-accent-text uppercase hover:underline">
                      View
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-12 bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-gray-200">
          <div className="relative z-10">
            <h4 className="text-xl font-bold mb-2">Uncle Joe's Rewards</h4>
            <p className="text-sm text-gray-400 mb-4 max-w-sm">
              Earn beans for every cup you enjoy. 10 beans = 1 free handcrafted drink.
            </p>
            <button className="bg-white text-gray-900 px-6 py-2 rounded-full text-xs font-bold hover:bg-gray-100 transition-colors">
              Join Now
            </button>
          </div>
          <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
}
