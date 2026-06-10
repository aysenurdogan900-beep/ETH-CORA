import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Toaster } from 'sonner';

export function Layout() {
  return (
    <div className="min-h-screen bg-black text-zinc-50 font-sans selection:bg-pink-500/30 flex flex-col">
      <Navbar />
      <main className="container mx-auto px-4 md:px-6 py-8 flex-grow">
        <Outlet />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" />
    </div>
  );
}
