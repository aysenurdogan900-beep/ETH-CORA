import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { SearchBar } from '@/components/ui/SearchBar';
import { CATEGORIES, MOCK_BRANDS } from '@/data';
import { BrandCard } from '@/components/ui/BrandCard';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function Home() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleClear = () => setSearch('');

  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    const lowerSearch = search.toLowerCase();
    return MOCK_BRANDS.filter(
      b => b.name.toLowerCase().includes(lowerSearch) || b.category.toLowerCase().includes(lowerSearch)
    ).slice(0, 5);
  }, [search]);

  const onSelectBrand = (id: string) => {
    navigate(`/brand/${id}`);
  };

  const highEthical = useMemo(() => MOCK_BRANDS.filter(b => b.ethicalScore >= 95).slice(0, 4), []);
  const popularAlternatives = useMemo(() => MOCK_BRANDS.filter(b => b.crueltyFree && b.vegan && !b.boycott).slice(4, 8), []);

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {/* Hero Section */}
      <section className="pt-10 md:pt-20 flex flex-col items-center text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-500/10 text-pink-400 font-medium text-sm mb-6 border border-pink-500/20"
        >
          <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
          Güncel ve tarafsız veritabanı
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6 leading-tight"
        >
          Ürünlerin Etik Durumunu <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-600">Anında Öğren</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl"
        >
          Cruelty-free durumunu kontrol et, boykot bilgilerini öğren ve daha etik alternatifler keşfet.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-2xl relative z-20"
        >
          <SearchBar
            large
            placeholder="Marka veya ürün ara..."
            value={search}
            onChange={handleSearchChange}
            onClear={handleClear}
          />

          <AnimatePresence>
            {search.trim() && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
              >
                {searchResults.length > 0 ? (
                  <ul className="py-2">
                    {searchResults.map(brand => (
                      <li key={brand.id}>
                        <button
                          onClick={() => onSelectBrand(brand.id)}
                          className="w-full flex items-center justify-between px-5 py-3 hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors text-left"
                        >
                          <div className="flex items-center gap-3">
                            <BrandLogo name={brand.name} logoUrl={brand.logoUrl} size="sm" />
                            <div>
                              <div className="font-medium text-zinc-900 dark:text-white">{brand.name}</div>
                              <div className="text-xs text-zinc-500">{brand.category}</div>
                            </div>
                          </div>
                          <div className="text-zinc-400 dark:text-zinc-600">→</div>
                        </button>
                      </li>
                    ))}
                    <li>
                      <button
                        onClick={() => navigate(`/search?q=${encodeURIComponent(search)}`)}
                        className="w-full px-5 py-3 text-sm text-pink-600 dark:text-pink-400 hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors text-center font-medium border-t border-zinc-200 dark:border-white/5"
                      >
                        Tüm sonuçları gör
                      </button>
                    </li>
                  </ul>
                ) : (
                  <div className="px-5 py-6 text-center text-zinc-500">
                    "{search}" için sonuç bulunamadı.
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'Marka', value: '350+' },
          { label: 'Ürün', value: '1200+' },
          { label: 'Cruelty-Free Marka', value: '180+' },
          { label: 'Vegan Marka', value: '95+' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/5 rounded-2xl p-6 text-center backdrop-blur-sm"
          >
            <div className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-2">{stat.value}</div>
            <div className="text-sm font-medium text-zinc-500 uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </section>

      {/* High Ethical Score Brands */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Haftanın Etik Markaları</h2>
          <button onClick={() => navigate('/search')} className="text-pink-600 dark:text-pink-400 font-medium hover:text-pink-500 dark:hover:text-pink-300">Tümünü Gör</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highEthical.map((brand, i) => (
            <BrandCard key={brand.id} brand={brand} delay={i * 0.1} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">Kategoriler</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              onClick={() => navigate(`/search?category=${encodeURIComponent(cat)}`)}
              className="px-6 py-4 bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/5 rounded-2xl text-zinc-700 dark:text-zinc-300 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20 transition-all text-left group"
            >
              <div className="group-hover:translate-x-1 transition-transform">
                {cat}
              </div>
            </motion.button>
          ))}
        </div>
      </section>
      
      {/* Popular Alternatives */}
      <section>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">En Popüler Alternatifler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularAlternatives.map((brand, i) => (
            <BrandCard key={brand.id} brand={brand} delay={i * 0.1} />
          ))}
        </div>
      </section>

    </div>
  );
}
