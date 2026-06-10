import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_BRANDS } from '@/data';
import { useMemo, useState, useEffect } from 'react';
import { CrueltyFreeBadge, VeganBadge, SustainableBadge, BoycottBadge, Badge } from '@/components/ui/Badges';
import { BrandCard } from '@/components/ui/BrandCard';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { motion } from 'motion/react';
import { Heart, ArrowLeft, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BrandDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  const brand = useMemo(() => MOCK_BRANDS.find(b => b.id === id), [id]);

  useEffect(() => {
    if (brand) {
      const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
      setIsFavorite(favs.includes(brand.id));
    }
  }, [brand]);

  const toggleFavorite = () => {
    if (!brand) return;
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    let newFavs;
    if (isFavorite) {
      newFavs = favs.filter((fId: string) => fId !== brand.id);
    } else {
      newFavs = [...favs, brand.id];
    }
    localStorage.setItem('favorites', JSON.stringify(newFavs));
    setIsFavorite(!isFavorite);
  };

  const alternatives = useMemo(() => {
    if (!brand) return [];
    return MOCK_BRANDS.filter(b => brand.alternatives.some(altName => b.name.includes(altName) || altName.includes(b.name)));
  }, [brand]);

  if (!brand) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-zinc-900 dark:text-white font-bold mb-4">Marka bulunamadı</h2>
        <button onClick={() => navigate(-1)} className="text-pink-600 dark:text-pink-400 hover:text-pink-500 dark:hover:text-pink-300">Geri dön</button>
      </div>
    );
  }

  const scoreColor = brand.ethicalScore >= 80 ? "text-emerald-500 dark:text-emerald-400" : brand.ethicalScore >= 50 ? "text-amber-500 dark:text-amber-400" : "text-red-500";

  return (
    <div className="max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="w-5 h-5" />
        Geri
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-xl mb-12 relative overflow-hidden shadow-sm dark:shadow-none"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/5 dark:bg-pink-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
          <BrandLogo name={brand.name} logoUrl={brand.logoUrl} size="xl" className="shadow-2xl flex-shrink-0" />

          <div className="flex-1 w-full">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">{brand.name}</h1>
                  <button 
                    onClick={toggleFavorite}
                    className="p-2 rounded-full bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 text-zinc-500 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-500 transition-colors"
                  >
                     <Heart className={cn("w-6 h-6 transition-transform", isFavorite && "fill-pink-500 text-pink-500 scale-110")} />
                  </button>
                </div>
                <div className="text-lg text-zinc-500 dark:text-zinc-400 mb-4">{brand.category}</div>
                {brand.parentCompany && (
                  <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-500 mb-6 bg-zinc-100 dark:bg-zinc-900/80 w-max px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/5">
                    <Building2 className="w-4 h-4" />
                    Ana Şirket: <span className="text-zinc-800 dark:text-zinc-300 font-medium">{brand.parentCompany}</span>
                  </div>
                )}
              </div>

              {/* Ethical Score Gauge */}
              <div className="flex flex-col items-center">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-32 h-32 absolute -rotate-90">
                    <path
                      className="text-zinc-200 dark:text-zinc-800"
                      strokeWidth="3"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className={scoreColor}
                      strokeDasharray={`${brand.ethicalScore}, 100`}
                      strokeWidth="3"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="flex flex-col items-center justify-center">
                     <span className={cn("text-3xl font-bold", scoreColor)}>{brand.ethicalScore}</span>
                     <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Puan</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              {brand.crueltyFree ? <CrueltyFreeBadge active /> : <Badge icon="❌">Hayvanlar Üzerinde Test Ediyor</Badge>}
              {brand.vegan ? <VeganBadge active /> : <Badge icon="🥩">Vegan Değil</Badge>}
              {brand.boycott ? <BoycottBadge active /> : <Badge icon="✅" variant="excellent">Boykot Listesinde Değil</Badge>}
              <SustainableBadge active={brand.sustainable} />
            </div>

            <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-white/10">
               <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Hakkında</h3>
               <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{brand.description}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Alternatives Section */}
      {alternatives.length > 0 && (
        <section>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Kullanıyorsan Bunları Deneyebilirsin</h2>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">Bu marka için önerdiğimiz daha etik alternatifler</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {alternatives.map((altBrand, i) => (
              <BrandCard key={altBrand.id} brand={altBrand} delay={i * 0.1} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
