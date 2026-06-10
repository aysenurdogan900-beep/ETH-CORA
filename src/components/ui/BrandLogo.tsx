import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const BRAND_DOMAINS: Record<string, string> = {
  "pantene": "pantene.com",
  "elidor": "sunsilk.com",
  "head & shoulders": "headandshoulders.com",
  "clear": "clearhaircare.com",
  "elseve": "lorealparis.com.tr",
  "bioxcin": "bioxcin.com.tr",
  "urban care": "urbancare.com.tr",
  "morfose": "morfose.com.tr",
  "dp": "dpdailyperfection.com",
  "tresan": "tresan.com.tr",
  "radical": "bioplusturkey.com",
  "davines": "davines.com",
  "insight": "insightprofessional.com",
  "kérastase": "kerastase.com.tr",
  "ogx": "ogxbeauty.com",
  "gliss": "schwarzkopf.com",
  "kerastase": "kerastase.com.tr",
  "aveda": "aveda.com",
  "garnier": "garnier.com.tr",
  "cetaphil": "cetaphil.com",
  "wet n wild": "wetnwildbeauty.com",
  "e.l.f.": "elfcosmetics.com",
  "revolution": "revolutionbeauty.com",
  "note cosmetics": "notecosmetics.com",
  "kiko milano": "kikocosmetics.com",
  "rimmel london": "rimmellondon.com",
  "beyu": "beyu.de",
  "catrice": "catrice.eu",
  "parodontax": "parodontax.com",
  "oral-b": "oralb.com.tr",
  "splat": "splatglobal.com",
  "curaprox": "curaprox.com.tr",
  "r.o.c.s.": "rocs.com.tr",
  "agarta": "agartakozmetik.com.tr",
  "meridol": "meridol.com.tr",
  "palmolive": "palmolive.com.tr",
  "le petit marseillais": "lepetitmarseillais.com.tr",
  "fa": "fa.com",
  "siveno": "siveno.com",
  "incia": "incia.com.tr",
  "the body shop": "thebodyshop.com.tr",
  "duru": "evyap.com.tr",
  "privacy": "privacy.com.tr",
  "blade": "blade.com.tr",
  "orkid": "orkid.com.tr",
  "molped": "molped.com.tr",
  "kotex": "kotex.com.tr",
  "sleepy": "sleepy.com.tr",
  "beije": "beije.co",
  "natracare": "natracare.com",
  "joya": "joya.com",
  "mustela": "mustela.com.tr",
  "uni baby": "eczacibasi.com.tr",
  "molfix": "molfix.com.tr",
  "sleepy baby": "sleepy.com.tr",
  "sebamed baby": "sebamed.com.tr",
  "incia baby": "incia.com.tr",
  "siveno baby": "siveno.com",
  "prima": "prima.com.tr",
  "evy baby": "evyap.com",
  "goo.n": "goon.com.tr",
  "solgar": "solgar.com.tr",
  "orzax": "orzax.com.tr",
  "supradyn": "supradyn.com.tr",
  "venatura": "venatura.com.tr",
  "new life": "newlife.com.tr",
  "zade vital": "zadevital.com.tr",
  "vitabiotics": "vitabiotics.com.tr",
  "ocean": "orzax.com.tr",
  "pharmaton": "pharmaton.com.tr",
  "centrum": "centrum.com.tr",
  "mad parfum": "madparfum.com",
  "bargello": "bargello.com.tr",
  "dp parfum": "dpparfum.com.tr",
  "eyfel parfum": "eyfelparfum.com.tr",
  "lorid": "lorid.com.tr",
  "chanel": "chanel.com",
  "dior": "dior.com",
  "tom ford": "tomford.com",
  "arko men": "arkomen.com",
  "nivea men": "nivea.com.tr",
  "jagler": "hunca.com",
  "derby": "derby.com.tr",
  "wilkinson sword": "wilkinsonsword.com",
  "round lab": "roundlab.com",
  "axis-y": "axis-y.com",
  "some by mi": "somebymi.com",
  "skin1004": "skin1004.com",
  "torriden": "torriden.com",
  "anua": "anua.com",
  "purito": "puritoen.com",
  "klairs": "klairscosmetics.com",
  "by wishtrend": "wishtrend.com",
  "benton": "bentoncosmetics.com",
  "heimish": "heimish.us",
  "mizon": "mizon.com",
  "laneige": "laneige.com",
  "innisfree": "innisfree.com",
  "etude house": "etude.com",
  "romand": "romand.us",
  "peripera": "clubclio.com",
  "clio": "clubclio.com",
  "lush": "lush.com",
  "mac": "maccosmetics.com.tr",
  "bobbi brown": "bobbibrown.com.tr",
  "carmex": "mycarmex.com",
  "blistex": "blistex.com",
  "caudalie": "caudalie.com",
  "nuxe": "nuxe.com",
  "darphin": "darphin.com",
  "aesop": "aesop.com",
  "fenty beauty": "fentybeauty.com",
  "rare beauty": "rarebeauty.com",
  "huda beauty": "hudabeauty.com",
  "charlotte tilbury": "charlottetilbury.com",
  "smashbox": "smashbox.com",
  "anastasia beverly hills": "anastasiabeverlyhills.com",
  "morphe": "morphe.com",
  "too faced": "toofaced.com",
  "tarte": "tartecosmetics.com",
  "glossier": "glossier.com",
  "milk makeup": "milkmakeup.com",
  "illamasqua": "illamasqua.com",
  "colourpop": "colourpop.com",
  "the inkey list": "theinkeylist.com",
  "drunk elephant": "drunkelephant.com",
  "good molecules": "goodmolecules.com",
  "roc": "rocskincare.com",
  "mario badescu": "mariobadescu.com",
  "olay": "olay.com",
  "skinceuticals": "skinceuticals.com",
  "eucerin": "eucerin.com",
  "aquaphor": "aquaphorus.com",
  "weleda": "weleda.com",
  "dr. hauschka": "drhauschka.com",
  "aussie": "aussie.com",
  "herbal essences": "herbalessences.com",
  "batiste": "batistehair.com",
  "amika": "loveamika.com",
  "olaplex": "olaplex.com",
  "briogeo": "briogeohair.com",
  "crescent": "crescent.com",
  "jason": "jason-personal-care.com",
  
  "maybelline": "maybelline.com.tr",
  "flormar": "flormar.com.tr",
  "m.a.c": "maccosmetics.com.tr",
  "nyx": "nyxcosmetics.com.tr",
  "kiko": "kikocosmetics.com",
  "l'oréal paris": "lorealparis.com.tr",
  "clinique": "clinique.com.tr",
  "golden rose": "goldenrose.com.tr",
  "farmasi": "farmasi.com.tr",
  "essence": "essence.eu",
  "note": "notecosmetics.com.tr",
  "pastel": "pastelkozmetik.com",
  "beaulis": "gratis.com",

  "bioderma": "bioderma.com.tr",
  "cerave": "cerave.com.tr",
  "la roche-posay": "laroche-posay.com.tr",
  "neutrogena": "neutrogena.com.tr",
  "nivea": "nivea.com.tr",
  "vichy": "vichy.com.tr",
  "sinoz": "sinoz.com.tr",
  "simple": "simple.co.uk",
  "the purest solutions": "thepurestsolutions.com",
  "maruderm": "maruderm.com",
  "the ordinary": "theordinary.com",
  "avene": "eau-thermale-avene.com.tr",
  "cosrx": "cosrx.com",
  "celcus": "celcus.com.tr",
  "simo": "simo.com.tr",

  "colgate": "colgate.com.tr",
  "ipana": "pg.com.tr",
  "signal": "signal.com.tr",
  "sensodyne": "sensodyne.com.tr",
  "marvis": "marvis.com",
  "gillette": "gillette.com.tr",
  "old spice": "oldspice.com",
  "axe": "axe.com",
  "emotion": "emotion.com.tr",
  "rexona": "rexona.com.tr",
  "dove": "dove.com",
  "arko": "arkomen.com",

  "solante": "solante.com",
  "sebamed sun": "sebamed.com.tr",
  "sebamed": "sebamed.com.tr",
  "bioxcin sun": "bioxcin.com.tr",
  "hamilton": "hamiltonsun.com.au",
  "garnier ambre solaire": "garnier.com.tr",
  "beauty of joseon": "beautyofjoseon.com",
  "missha": "missha.com.tr",
  "isntree": "isntree.com",

  "oriflame": "oriflame.com.tr",
  "avon": "avon.com.tr",
  "zara": "zara.com",
  "isana": "rossmann.com.tr",
  "dalin": "dalin.com.tr",
  "eyüp sabri tuncer": "eyupsabrituncer.com"
};

export function BrandLogo({ name, logoUrl: providedLogoUrl, className, size = 'md' }: { name: string, logoUrl?: string, className?: string, size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  const sizes = {
    sm: "w-8 h-8 text-xs rounded-xl",
    md: "w-14 h-14 text-sm rounded-xl md:rounded-2xl",
    lg: "w-16 h-16 text-xl rounded-2xl",
    xl: "w-32 h-32 text-4xl rounded-3xl"
  };

  const cleanName = name.split(' (')[0].toLowerCase().trim();
  const mappedDomain = BRAND_DOMAINS[cleanName] || `${cleanName.replace(/[^a-z0-9-]/g, '')}.com`;
  
  const clearbitUrl = `https://logo.clearbit.com/${mappedDomain}`;
  
  const [src, setSrc] = useState<string>(providedLogoUrl || clearbitUrl);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setSrc(providedLogoUrl || clearbitUrl);
    setHasError(false);
  }, [name, providedLogoUrl, clearbitUrl]);

  const handleError = () => {
    // If we tried provided URL and it failed, try clearbit as fallback
    if (src === providedLogoUrl && providedLogoUrl !== clearbitUrl) {
      setSrc(clearbitUrl);
    } else {
      setHasError(true);
    }
  };

    if (hasError) {
    return (
      <div className={cn("bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/5 flex items-center justify-center shrink-0", sizes[size], className)}>
        <span className="font-bold text-zinc-400 dark:text-zinc-500 text-center uppercase tracking-wider">{name.substring(0, 2)}</span>
      </div>
    );
  }

  return (
    <div className={cn("bg-white border border-black/5 dark:border-white/10 flex items-center justify-center shrink-0 overflow-hidden", sizes[size], className)}>
      <img 
        src={src} 
        alt={name} 
        className="object-contain w-full h-full p-2" 
        onError={handleError}
      />
    </div>
  );
}
