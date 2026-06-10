import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 dark:border-white/5 bg-white/80 dark:bg-zinc-950/80 mt-16 pt-16 pb-8 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* Logo & Info */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 group mb-4 w-fit">
              <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-600 dark:text-pink-500 transition-colors">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-zinc-900 dark:text-white">Ethicora</span>
            </Link>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-sm">
              Kozmetik ve kişisel bakım ürünleri için bağımsız etik tüketim rehberi. Daha bilinçli kararlar vermenize yardımcı olmak için tasarlandı.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-zinc-900 dark:text-white font-semibold mb-2">Ürün</h4>
            <Link to="/search" className="text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors text-sm w-fit">Marka Ara</Link>
            <Link to="/compare" className="text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors text-sm w-fit">Karşılaştırma</Link>
            <Link to="/favorites" className="text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors text-sm w-fit">Favoriler</Link>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-zinc-900 dark:text-white font-semibold mb-2">Şirket & Yasal</h4>
            <Link to="/about" className="text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors text-sm w-fit">Hakkımızda</Link>
            <Link to="/contact" className="text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors text-sm w-fit">İletişim</Link>
            <Link to="#" className="text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors text-sm w-fit">Gizlilik Politikası</Link>
            <Link to="#" className="text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors text-sm w-fit">Kullanım Şartları</Link>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-200 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">
            © 2026 Ethicora. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
