import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  icon?: string;
  variant?: 'cruelty-free' | 'vegan' | 'sustainable' | 'excellent' | 'boycott' | 'neutral';
  className?: string;
}

export function Badge({ children, icon, variant = 'neutral', className }: BadgeProps) {
  const styles = {
    'cruelty-free': 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20',
    'vegan': 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    'sustainable': 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    'excellent': 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    'boycott': 'bg-red-500/10 text-red-600 dark:text-red-500 border-red-500/20',
    'neutral': 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
  };

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm",
      styles[variant],
      className
    )}>
      {icon && <span>{icon}</span>}
      {children}
    </div>
  );
}

export function CrueltyFreeBadge({ active }: { active: boolean }) {
  if (!active) return null;
  return <Badge icon="🐰" variant="cruelty-free">Cruelty-Free</Badge>;
}

export function VeganBadge({ active }: { active: boolean }) {
  if (!active) return null;
  return <Badge icon="🌱" variant="vegan">Vegan</Badge>;
}

export function SustainableBadge({ active }: { active: boolean }) {
  if (!active) return null;
  return <Badge icon="♻️" variant="sustainable">Sürdürülebilir</Badge>;
}

export function BoycottBadge({ active }: { active: boolean }) {
  if (!active) return null;
  return <Badge icon="⚠️" variant="boycott">Boykot</Badge>;
}
