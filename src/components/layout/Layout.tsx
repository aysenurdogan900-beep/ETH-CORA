import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Toaster } from 'sonner';
import { useTheme } from '../ThemeProvider';

export function Layout() {
  const { theme } = useTheme();
  
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50 font-sans selection:bg-pink-500/30 flex flex-col transition-colors duration-300">
      <Navbar />
      <main className="container mx-auto px-4 md:px-6 py-8 flex-grow">
        <Outlet />
      </main>
      <Footer />
      <Toaster theme={theme as any} position="bottom-right" />
    </div>
  );
}
