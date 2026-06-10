import { Brand } from '@/types';
import { motion } from 'motion/react';
import { CrueltyFreeBadge, VeganBadge, SustainableBadge, BoycottBadge } from './Badges';
import { BrandLogo } from './BrandLogo';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

interface BrandCardProps {
  brand: Brand;
  className?: string;
  delay?: number;
}

export function BrandCard({ brand, className, delay = 0 }: BrandCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/brand/${brand.id}`)}
      className={cn(
        "bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/10 rounded-2xl p-5 backdrop-blur-md cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/60 hover:border-zinc-300 dark:hover:border-white/20 transition-all group flex flex-col h-full shadow-sm dark:shadow-none",
        className
      )}
    >
      <div className="flex justify-between items-start mb-5">
        <div className="flex gap-3 items-center">
          <BrandLogo name={brand.name} logoUrl={brand.logoUrl} size="md" />
          <div>
            <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-0.5 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors line-clamp-1">{brand.name}</h3>
            <p className="text-zinc-500 text-sm">{brand.category}</p>
          </div>
        </div>
        <div className="flex flex-col items-end shrink-0 pl-2">
          <div className="relative w-10 h-10 flex items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black">
            <svg viewBox="0 0 36 36" className="w-10 h-10 absolute -rotate-90">
              <path
                className="text-zinc-200 dark:text-zinc-800"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={brand.ethicalScore >= 80 ? "text-emerald-500 dark:text-emerald-400" : brand.ethicalScore >= 50 ? "text-amber-500 dark:text-amber-400" : "text-red-500"}
                strokeDasharray={`${brand.ethicalScore}, 100`}
                strokeWidth="3"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="text-xs font-bold text-zinc-900 dark:text-white">{brand.ethicalScore}</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        <CrueltyFreeBadge active={brand.crueltyFree} />
        <VeganBadge active={brand.vegan} />
        <BoycottBadge active={brand.boycott} />
        <SustainableBadge active={brand.sustainable} />
      </div>
    </motion.div>
  );
}
