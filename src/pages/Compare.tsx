import { useState, useMemo } from 'react';
import { MOCK_BRANDS } from '@/data';
import { BrandCard } from '@/components/ui/BrandCard';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Brand } from '@/types';

function BrandSelector({ label, selectedId, onSelect }: { label: string, selectedId: string | null, onSelect: (id: string | null) => void }) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const selectedBrand = useMemo(() => MOCK_BRANDS.find(b => b.id === selectedId), [selectedId]);

  const results = useMemo(() => {
    if (!search.trim()) return MOCK_BRANDS;
    const q = search.toLowerCase();
    return MOCK_BRANDS.filter(b => b.name.toLowerCase().includes(q));
  }, [search]);

  if (selectedBrand) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-3xl p-6 md:p-8 mb-4 relative shadow-2xl">
        <button 
          onClick={() => onSelect(null)}
          className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-900 dark:hover:text-white bg-zinc-100 dark:bg-black/50 rounded-full p-2 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <BrandLogo name={selectedBrand.name} logoUrl={selectedBrand.logoUrl} size="lg" className="mb-5 shadow-lg" />
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-1 tracking-tight">{selectedBrand.name}</h3>
        <p className="text-zinc-500 text-sm mb-6 font-medium">{selectedBrand.category}</p>
        
        <div className="flex items-center gap-2">
            <span className={cn("text-2xl font-bold", selectedBrand.ethicalScore >= 80 ? "text-emerald-500 dark:text-emerald-400" : selectedBrand.ethicalScore >= 50 ? "text-amber-500 dark:text-amber-400" : "text-red-500")}>
              {selectedBrand.ethicalScore}
            </span>
            <span className="text-xs uppercase text-zinc-600 font-bold tracking-wider">Puan</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mb-4">
      <div 
        className="bg-white dark:bg-zinc-900/50 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-pink-500/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer min-h-[200px]"
        onClick={() => setIsOpen(true)}
      >
        <Search className="w-8 h-8 text-zinc-400 dark:text-zinc-600 mb-4" />
        <h3 className="text-zinc-900 dark:text-white font-medium mb-1">{label} Seç</h3>
        <p className="text-sm text-zinc-500">Aramak için tıklayın</p>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 z-20 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 rounded-2xl p-4 flex flex-col"
          >
            <div className="flex items-center gap-2 mb-4">
              <input 
                autoFocus
                placeholder="Marka adı..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 rounded-xl px-4 py-2 text-zinc-900 dark:text-white focus:outline-none focus:border-pink-500/50"
              />
              <button onClick={() => setIsOpen(false)} className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1 pr-2 scrollbar-thin">
              {results.map(b => (
                <button
                  key={b.id}
                  onClick={() => { onSelect(b.id); setIsOpen(false); }}
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors text-zinc-900 dark:text-white flex items-center gap-3"
                >
                  <BrandLogo name={b.name} logoUrl={b.logoUrl} size="sm" />
                  <div>
                    <div className="font-medium">{b.name}</div>
                    <div className="text-xs text-zinc-500">{b.category}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ComparisonRow({ label, val1, val2, render }: { label: string, val1: any, val2: any, render: (val: any) => React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_2fr] gap-4 py-6 border-b border-zinc-200 dark:border-white/5 items-center">
      <div className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">{label}</div>
      <div className="bg-zinc-100 dark:bg-zinc-900/30 p-4 rounded-xl">{render(val1)}</div>
      <div className="bg-zinc-100 dark:bg-zinc-900/30 p-4 rounded-xl">{render(val2)}</div>
    </div>
  );
}

const BooleanResult = ({ value, labelTrue, labelFalse }: { value: boolean, labelTrue: string, labelFalse: string }) => {
  if (value) {
    return <div className="flex items-center gap-2 text-emerald-500 dark:text-emerald-400 font-medium"><ShieldCheck className="w-5 h-5" /> {labelTrue}</div>;
  }
  return <div className="flex items-center gap-2 text-red-500 font-medium"><X className="w-5 h-5" /> {labelFalse}</div>;
};


export function Compare() {
  const [brand1Id, setBrand1Id] = useState<string | null>(null);
  const [brand2Id, setBrand2Id] = useState<string | null>(null);

  const brand1 = useMemo(() => MOCK_BRANDS.find(b => b.id === brand1Id), [brand1Id]);
  const brand2 = useMemo(() => MOCK_BRANDS.find(b => b.id === brand2Id), [brand2Id]);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">Marka Karşılaştırma</h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-lg">İki markayı yan yana görerek daha etik olanı seçin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-4 md:gap-8 mb-12">
        <BrandSelector label="1. Markayı" selectedId={brand1Id} onSelect={setBrand1Id} />
        <BrandSelector label="2. Markayı" selectedId={brand2Id} onSelect={setBrand2Id} />
      </div>

      {brand1 && brand2 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-sm dark:shadow-none"
        >
          <div className="hidden md:grid grid-cols-[1fr_2fr_2fr] gap-4 pb-4 border-b border-zinc-200 dark:border-white/10 mb-4">
             <div></div>
             <div className="font-bold text-xl text-zinc-900 dark:text-white text-center bg-zinc-100 dark:bg-white/5 py-3 rounded-xl">{brand1.name}</div>
             <div className="font-bold text-xl text-zinc-900 dark:text-white text-center bg-zinc-100 dark:bg-white/5 py-3 rounded-xl">{brand2.name}</div>
          </div>

          <ComparisonRow 
            label="Kategori"
            val1={brand1.category}
            val2={brand2.category}
            render={v => <span className="text-zinc-900 dark:text-white font-medium">{v}</span>}
          />
          <ComparisonRow 
            label="Ana Şirket"
            val1={brand1.parentCompany || 'Bağımsız / Bilinmiyor'}
            val2={brand2.parentCompany || 'Bağımsız / Bilinmiyor'}
            render={v => <span className="text-zinc-700 dark:text-zinc-300">{v}</span>}
          />
          <ComparisonRow 
            label="Cruelty-Free"
            val1={brand1.crueltyFree}
            val2={brand2.crueltyFree}
            render={v => <BooleanResult value={v} labelTrue="Evet (Hayvan deneyi yapmıyor)" labelFalse="Hayır (Test ediyor)" />}
          />
          <ComparisonRow 
            label="Vegan"
            val1={brand1.vegan}
            val2={brand2.vegan}
            render={v => <BooleanResult value={v} labelTrue="Tamamen Vegan" labelFalse="Hayvansal içerik kullanıyor" />}
          />
          <ComparisonRow 
            label="Boykot Durumu"
            val1={!brand1.boycott} // invert so true = good
            val2={!brand2.boycott}
            render={v => <BooleanResult value={v} labelTrue="Boykot Dahilinde Değil" labelFalse="Boykot Edilen Marka" />}
          />
        </motion.div>
      )}
    </div>
  );
}
