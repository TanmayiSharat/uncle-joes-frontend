import { useState, useEffect } from 'react';
import { Coffee, Loader2, AlertCircle, Search } from 'lucide-react';
import { motion } from 'motion/react';

const API_BASE_URL = "https://uncle-joes-api-16192307652.us-central1.run.app";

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
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const baseUrl = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
        const response = await fetch(`${baseUrl}/menu`);

        if (!response.ok) {
          throw new Error('Failed to fetch menu data');
        }

        const data = await response.json();

        if (Array.isArray(data)) {
          setMenu(data);
        } else if (Array.isArray(data.menu)) {
          setMenu(data.menu);
        } else if (Array.isArray(data.menu_items)) {
          setMenu(data.menu_items);
        } else if (Array.isArray(data.items)) {
          setMenu(data.items);
        } else {
          setMenu([]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const safeMenu = Array.isArray(menu) ? menu : [];

  const categoryOptions = [
    'All',
    ...Array.from(new Set(safeMenu.map((item) => item.category).filter(Boolean)))
  ];

  const filteredMenu = safeMenu.filter((item) => {
    const name = item.name ?? '';
    const category = item.category ?? '';

    const matchesSearch =
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const groupedMenu = filteredMenu.reduce((acc, item) => {
    const category = item.category || 'Other';

    if (!acc[category]) {
      acc[category] = [];
    }

    acc[category].push(item);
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
        <h2 className="text-xl font-semibold text-gray-900">Oops! We couldn&apos;t load the menu</h2>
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
    <div id="menu-page" className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Coffee className="w-5 h-5 coffee-accent-text" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] coffee-accent-text">
              Uncle Joe&apos;s Menu
            </p>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            Handcrafted Menu
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Search by item name or filter by category.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_220px] mb-10">
        <div className="relative">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">
            Search Menu
          </label>

          <input
            type="text"
            placeholder="Search drinks, tea, coffee..."
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-4 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-[#6F4E37]/20 focus:border-[#6F4E37] outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <Search className="absolute right-3 bottom-3 text-gray-400 w-4 h-4" />
        </div>

        <div>
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">
            Category
          </label>

          <select
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#6F4E37]/20 focus:border-[#6F4E37] outline-none transition-all"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {Object.keys(groupedMenu).length > 0 ? (
        <div className="space-y-10">
          {Object.entries(groupedMenu).map(([category, items], catIndex) => (
            <section key={category} id={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] coffee-accent-text">
                  {category}
                </h3>
                <div className="flex-1 h-[1px] bg-gray-100"></div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, itemIndex) => (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: catIndex * 0.1 + itemIndex * 0.05 }}
                    key={`${item.name}-${itemIndex}`}
                    className="glass-card p-4 rounded-2xl flex justify-between items-center group hover:border-[#6F4E37]/30 transition-all shadow-sm"
                  >
                    <div>
                      <h4 className="font-bold text-gray-800 group-hover:coffee-accent-text transition-colors">
                        {item.name || 'Unnamed Item'}
                      </h4>

                      <div className="flex gap-2 text-[10px] text-gray-400 mt-1">
                        <span className="bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
                          {item.size || 'Standard'}
                        </span>
                        <span>•</span>
                        <span>{item.calories ?? 0} Cal</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900">
                        ${Number(item.price ?? 0).toFixed(2)}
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
              <h4 className="text-xl font-bold mb-2">Uncle Joe&apos;s Rewards</h4>

              <p className="text-sm text-gray-400 mb-4 max-w-sm">
                Log in to view your Coffee Club points and order history.
              </p>
            </div>

            <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      ) : (
        <div className="py-16 text-center text-gray-500 text-sm bg-white rounded-2xl border border-gray-100">
          No menu items found.
        </div>
      )}
    </div>
  );
}