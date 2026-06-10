import { useState, useEffect } from 'react';
import { MOCK_BRANDS } from '@/data';
import { BrandCard } from '@/components/ui/BrandCard';
import { Brand } from '@/types';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Favorites() {
  const [favorites, setFavorites] = useState<Brand[]>([]);

  useEffect(() => {
    const favIds = JSON.parse(localStorage.getItem('favorites') || '[]');
    const favBrands = MOCK_BRANDS.filter(b => favIds.includes(b.id));
    setFavorites(favBrands);
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center">
          <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Favorilerim</h1>
          <p className="text-zinc-600 dark:text-zinc-500 mt-1">Takip ettiğiniz ve kaydettiğiniz markalar</p>
        </div>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((brand, i) => (
            <BrandCard key={brand.id} brand={brand} delay={i * 0.05} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white dark:bg-zinc-900/30 rounded-3xl border border-zinc-200 dark:border-white/5 shadow-sm dark:shadow-none">
          <Heart className="w-16 h-16 text-zinc-300 dark:text-zinc-700 mx-auto mb-6" />
          <h3 className="text-2xl font-medium text-zinc-900 dark:text-white mb-3">Henüz favori markan yok</h3>
          <p className="text-zinc-600 dark:text-zinc-500 mb-8 max-w-sm mx-auto">Markaları inceleyip beğendiklerini favorilerine ekleyerek kendi etik rehberini oluşturabilirsin.</p>
          <Link 
            to="/search" 
            className="px-8 py-3 bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 rounded-full font-bold transition-all"
          >
            Markaları Keşfet
          </Link>
        </div>
      )}
    </div>
  );
}
