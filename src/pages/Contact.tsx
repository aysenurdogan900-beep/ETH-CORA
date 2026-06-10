import { Mail, MapPin, MessageSquare, Send, Github, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { motion } from 'motion/react';

const contactSchema = z.object({
  name: z.string().min(2, "İsim en az 2 karakter olmalıdır"),
  email: z.string().email("Geçerli bir e-posta adresi giriniz"),
  subject: z.string().min(5, "Konu en az 5 karakter olmalıdır"),
  message: z.string().min(10, "Mesajınız en az 10 karakter olmalıdır"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
    toast.success("Mesajınız başarıyla gönderildi.");
    reset();
  };

  const contactCards = [
    { icon: Mail, title: "E-posta", content: "hello@ethicora.com", href: "mailto:hello@ethicora.com" },
    { icon: MapPin, title: "Konum", content: "Türkiye", href: null },
    { icon: MessageSquare, title: "Destek", content: "48 saat içinde dönüş", href: null }
  ];

  const socials = [
    { icon: Twitter, href: "#", name: "X (Twitter)" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Linkedin, href: "#", name: "LinkedIn" },
    { icon: Github, href: "#", name: "GitHub" },
  ];

  return (
    <div className="flex flex-col gap-16 items-center w-full max-w-6xl mx-auto py-10">
      
      {/* HERO */}
      <section className="text-center space-y-4 pt-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-2">
          Bizimle İletişime Geçin
        </h1>
        <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Soru, öneri veya marka güncelleme talepleriniz için bize ulaşabilirsiniz.
        </p>
      </section>

      {/* CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {contactCards.map((card, i) => {
          const Icon = card.icon;
          const Wrapper = card.href ? 'a' : 'div';
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Wrapper 
                href={card.href || undefined}
                className={`group flex flex-col items-center gap-4 p-8 rounded-3xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm dark:shadow-none ${card.href ? 'cursor-pointer' : ''}`}
              >
                <div className="w-14 h-14 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:bg-pink-100 dark:group-hover:bg-pink-500/10 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <h3 className="font-medium text-zinc-900 dark:text-white mb-1">{card.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">{card.content}</p>
                </div>
              </Wrapper>
            </motion.div>
          );
        })}
      </section>

      {/* FORM & SOCIALS */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-5 gap-12 items-start mt-8">
        
        {/* Contact Form */}
        <div className="lg:col-span-3 p-8 md:p-10 rounded-3xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/5 backdrop-blur-md shadow-sm dark:shadow-none">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">Mesaj Gönder</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Ad Soyad</label>
                <input 
                  type="text"
                  {...register("name")}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all"
                  placeholder="Ahmet Yılmaz"
                />
                {errors.name && <p className="text-red-400 text-xs">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">E-posta</label>
                <input 
                  type="email"
                  {...register("email")}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all"
                  placeholder="ahmet@ornek.com"
                />
                {errors.email && <p className="text-red-500 dark:text-red-400 text-xs">{errors.email.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Konu</label>
              <input 
                type="text"
                {...register("subject")}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all"
                placeholder="Marka ekleme talebi..."
              />
              {errors.subject && <p className="text-red-500 dark:text-red-400 text-xs">{errors.subject.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Mesaj</label>
              <textarea 
                rows={5}
                {...register("message")}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all resize-none"
                placeholder="Mesajınızı buraya yazın..."
              />
              {errors.message && <p className="text-red-500 dark:text-red-400 text-xs">{errors.message.message}</p>}
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold px-6 py-4 rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white dark:border-zinc-900 border-t-transparent dark:border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Mesaj Gönder
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Socials & Empty Map Area */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/5 backdrop-blur-md shadow-sm dark:shadow-none">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">Bizi Takip Edin</h2>
            <div className="grid grid-cols-2 gap-4">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a 
                    key={social.name}
                    href={social.href}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-pink-500/50 hover:text-pink-600 dark:hover:text-pink-400 transition-all group"
                  >
                    <Icon className="w-5 h-5 text-zinc-500 dark:text-zinc-400 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors" />
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="w-full h-48 md:h-64 rounded-3xl bg-zinc-100 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/5 overflow-hidden relative shadow-sm dark:shadow-none">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="absolute inset-0 flex items-center justify-center flex-col gap-2 opacity-50 text-zinc-600 dark:text-zinc-500">
               <MapPin className="w-8 h-8 currentColor" />
               <span className="currentColor font-medium text-sm">Harita Önizlemesi</span>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}
