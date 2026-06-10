import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchBar } from '@/components/ui/SearchBar';
import { MOCK_BRANDS, CATEGORIES } from '@/data';
import { BrandCard } from '@/components/ui/BrandCard';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  
  // Filters
  const [filterCrueltyFree, setFilterCrueltyFree] = useState(false);
  const [filterVegan, setFilterVegan] = useState(false);
  const [filterNoBoycott, setFilterNoBoycott] = useState(false);

  useEffect(() => {
    const params: Record<string, string> = {};
    if (query) params.q = query;
    if (category) params.category = category;
    setSearchParams(params, { replace: true });
  }, [query, category, setSearchParams]);

  const results = useMemo(() => {
    return MOCK_BRANDS.filter(brand => {
      const matchQuery = brand.name.toLowerCase().includes(query.toLowerCase());
      const matchCategory = category ? brand.category === category : true;
      const matchCf = filterCrueltyFree ? brand.crueltyFree : true;
      const matchVegan = filterVegan ? brand.vegan : true;
      const matchBoycott = filterNoBoycott ? !brand.boycott : true;

      return matchQuery && matchCategory && matchCf && matchVegan && matchBoycott;
    });
  }, [query, category, filterCrueltyFree, filterVegan, filterNoBoycott]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0 space-y-8">
        <div>
          <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">Arama</h3>
          <SearchBar
            placeholder="Marka ara..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery('')}
          />
        </div>

        <div>
           <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">Filtreler</h3>
           <div className="space-y-3">
             <label className="flex items-center gap-3 cursor-pointer group">
               <div className={cn("w-5 h-5 rounded border flex items-center justify-center transition-colors", filterCrueltyFree ? "bg-pink-500 border-pink-500" : "border-zinc-300 dark:border-zinc-700 group-hover:border-pink-500/50")}>
                 {filterCrueltyFree && <div className="w-2.5 h-2.5 bg-white rounded-sm" />}
               </div>
               <span className="text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">🐰 Cruelty-Free</span>
               <input type="checkbox" className="hidden" checked={filterCrueltyFree} onChange={() => setFilterCrueltyFree(!filterCrueltyFree)} />
             </label>
             <label className="flex items-center gap-3 cursor-pointer group">
               <div className={cn("w-5 h-5 rounded border flex items-center justify-center transition-colors", filterVegan ? "bg-pink-500 border-pink-500" : "border-zinc-300 dark:border-zinc-700 group-hover:border-pink-500/50")}>
                 {filterVegan && <div className="w-2.5 h-2.5 bg-white rounded-sm" />}
               </div>
               <span className="text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">🌱 Sadece Vegan</span>
               <input type="checkbox" className="hidden" checked={filterVegan} onChange={() => setFilterVegan(!filterVegan)} />
             </label>
             <label className="flex items-center gap-3 cursor-pointer group">
               <div className={cn("w-5 h-5 rounded border flex items-center justify-center transition-colors", filterNoBoycott ? "bg-pink-500 border-pink-500" : "border-zinc-300 dark:border-zinc-700 group-hover:border-pink-500/50")}>
                 {filterNoBoycott && <div className="w-2.5 h-2.5 bg-white rounded-sm" />}
               </div>
               <span className="text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">✅ Boykotsuz</span>
               <input type="checkbox" className="hidden" checked={filterNoBoycott} onChange={() => setFilterNoBoycott(!filterNoBoycott)} />
             </label>
           </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">Kategoriler</h3>
          <div className="flex flex-col gap-1 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
            <button
              onClick={() => setCategory('')}
              className={cn(
                "text-left px-3 py-2 rounded-lg text-sm transition-colors",
                !category ? "bg-zinc-200 dark:bg-white/10 text-zinc-900 dark:text-white font-medium" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-zinc-200"
              )}
            >
              Tümü
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "text-left px-3 py-2 rounded-lg text-sm transition-colors",
                  category === cat ? "bg-zinc-200 dark:bg-white/10 text-zinc-900 dark:text-white font-medium" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-zinc-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Results */}
      <main className="flex-1">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Tüm Markalar</h1>
          <div className="text-sm text-zinc-500">
            {results.length} sonuç bulundu
          </div>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {results.map((brand, i) => (
              <BrandCard key={brand.id} brand={brand} delay={Math.min(i * 0.05, 0.3)} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-zinc-100/50 dark:bg-zinc-900/30 rounded-3xl border border-zinc-200 dark:border-white/5">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-medium text-zinc-900 dark:text-white mb-2">Sonuç bulunamadı</h3>
            <p className="text-zinc-600 dark:text-zinc-500">Arama kriterlerinizi değiştirerek tekrar deneyin.</p>
            <button 
              onClick={() => { setQuery(''); setCategory(''); setFilterCrueltyFree(false); setFilterVegan(false); setFilterNoBoycott(false); }}
              className="mt-6 px-6 py-2 bg-zinc-200 dark:bg-white/10 hover:bg-zinc-300 dark:hover:bg-white/20 text-zinc-900 dark:text-white rounded-full font-medium transition-colors"
            >
              Filtreleri Temizle
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
