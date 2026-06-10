import { ShieldCheck, Heart, Leaf, RefreshCw, Eye, MousePointerClick, Library, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export function About() {
  const values = [
    { icon: Heart, title: "Hayvan Dostu", desc: "Kozmetik dünyasında zulme yer olmadığını savunuyoruz." },
    { icon: Leaf, title: "Vegan Seçenekler", desc: "Hayvansal içerik barındırmayan markaları öne çıkarıyoruz." },
    { icon: RefreshCw, title: "Sürdürülebilirlik", desc: "Çevresel etkisi düşük, gezegen dostu üretim yapan markaları destekliyoruz." },
    { icon: Eye, title: "Şeffaflık", desc: "Tüm verilerimizi güvenilir ve bağımsız kaynaklardan açıkça derliyoruz." },
    { icon: ShieldCheck, title: "Bilinçli Tüketim", desc: "Alışveriş alışkanlıklarınızı değerlerinizle eşleştirmeniz için rehberlik ediyoruz." }
  ];

  const steps = [
    { icon: MousePointerClick, title: "Marka veya ürün ara", desc: "Kullandığın veya merak ettiğin markaları platformumuzda basitçe ara." },
    { icon: Library, title: "Etik bilgileri incele", desc: "Markanın puanını, cruelty-free veya sürdürülebilirlik durumunu şeffafça gör." },
    { icon: RefreshCw, title: "Daha iyi alternatifleri keşfet", desc: "Eğer marka etik standartlarına uymuyorsa, sana daha iyi alternatifler önerelim." }
  ];

  const faqs = [
    { 
      q: "Etik puan nasıl hesaplanıyor?", 
      a: "Etik puan hesaplanırken markanın hayvanlar üzerinde deney yapıp yapmadığı (cruelty-free), vegan ürün seçenekleri, sürdürülebilir ambalaj/üretim kullanımı ve varsa boykot durumları bir arada dikkate alınarak 0-100 arası bir değer olarak şeffafça belirleniyor." 
    },
    { 
      q: "Veriler ne kadar güncel?", 
      a: "Sistemimizdeki veriler PETA, Leaping Bunny, marka resmi açıklamaları ve bağımsız denetleme kuruluşları gibi kaynaklardan düzenli olarak incelenip sürekli güncel tutulmaktadır." 
    },
    { 
      q: "Boykot bilgileri nasıl belirleniyor?", 
      a: "Küresel ölçekte doğrulabilen ve geniş çapta kabul gören, insan hakları ve çevresel sorunlara duyarlı bağımsız araştırma raporları referans alınarak aktarılmaktadır." 
    },
    { 
      q: "Alternatif markalar nasıl öneriliyor?", 
      a: "Seçtiğiniz markayla aynı kategoride (örneğin cilt bakımı) üretim yapan, ancak daha yüksek etik puana ve özellikle cruelty-free sertifikasına sahip markalar analiz edilerek size sunulur." 
    }
  ];

  return (
    <div className="flex flex-col gap-24 items-center w-full max-w-5xl mx-auto py-10">
      
      {/* HERO SECTION */}
      <section className="relative w-full text-center space-y-6 pt-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur-[100px] -z-10 rounded-full" />
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4"
        >
          Etik Tüketim <br className="md:hidden" /> Daha Şeffaf Olsun
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed"
        >
          <strong className="text-zinc-900 dark:text-white font-medium">Ethicora</strong>, kullanıcıların kozmetik ve kişisel bakım ürünleri hakkında daha bilinçli kararlar verebilmesi için geliştirilen bağımsız bir etik alışveriş platformudur.
        </motion.p>
      </section>

      {/* MİSYON & VİZYON */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 backdrop-blur-sm shadow-sm dark:shadow-none"
        >
          <div className="w-12 h-12 bg-pink-50 dark:bg-pink-500/10 rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck className="w-6 h-6 text-pink-600 dark:text-pink-400" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Misyonumuz</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
            Tüketicilerin cruelty-free, vegan, sürdürülebilir ve etik değerlere uygun markaları kolayca keşfetmesini sağlamak.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
          className="p-8 rounded-3xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 backdrop-blur-sm shadow-sm dark:shadow-none"
        >
          <div className="w-12 h-12 bg-purple-50 dark:bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6">
            <Eye className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Vizyonumuz</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
            Etik alışveriş kararlarını herkes için erişilebilir hale getiren dünyanın en güvenilir tüketici platformlarından biri olmak.
          </p>
        </motion.div>
      </section>

      {/* DEĞERLERİMİZ */}
      <section className="w-full space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">Değerlerimiz</h2>
          <p className="text-zinc-600 dark:text-zinc-400">Pusulamızı oluşturan temel prensipler</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div 
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group p-6 rounded-2xl bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col items-center text-center gap-4 shadow-sm dark:shadow-none"
              >
                <div className="w-14 h-14 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-pink-100 dark:group-hover:bg-pink-500/10 group-hover:text-pink-600 dark:group-hover:text-pink-400 text-zinc-500 dark:text-zinc-400 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-500 leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* NASIL ÇALIŞIR? */}
      <section className="w-full space-y-16 py-10">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">Nasıl Çalışır?</h2>
          <p className="text-zinc-600 dark:text-zinc-400">Üç basit adımla kendi etik standardını oluştur</p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-300 dark:via-zinc-800 to-transparent -translate-y-1/2 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 relative">
            {steps.map((st, i) => {
              const Icon = st.icon;
              return (
                <div key={st.title} className="flex flex-col items-center text-center relative gap-6">
                  <div className="w-16 h-16 rounded-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-pink-600 dark:text-pink-400 z-10 shadow-sm dark:shadow-xl dark:shadow-black relative">
                    <Icon className="w-7 h-7" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center text-white text-xs font-bold font-mono">
                      {i + 1}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">{st.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">{st.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="w-full max-w-3xl space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">Sıkça Sorulan Sorular</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details 
              key={idx}
              className="group bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800 rounded-2xl [&_summary::-webkit-details-marker]:hidden shadow-sm dark:shadow-none"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 font-medium text-zinc-900 dark:text-white">
                <span className="text-lg">{faq.q}</span>
                <span className="shrink-0 transition duration-300 group-open:-rotate-180">
                  <svg xmlns="http://www.w3.org/2000/svg" className="size-5 text-zinc-400 dark:text-zinc-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full pt-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500 to-purple-600 p-10 md:p-16 text-center shadow-2xl">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Daha Bilinçli Alışverişe Başla</h2>
            <p className="text-pink-100 text-lg max-w-lg mx-auto">
              Hemen şimdi merak ettiğin veya satın almak istediğin markaları araştır.
            </p>
            <Link 
              to="/search" 
              className="inline-flex items-center gap-2 bg-white text-pink-600 font-semibold px-8 py-4 rounded-xl hover:bg-zinc-50 hover:scale-105 transition-all shadow-xl mt-4"
            >
              Marka Ara
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
