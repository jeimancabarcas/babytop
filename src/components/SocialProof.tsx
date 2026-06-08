import { useState, useEffect } from "react";
import { ShoppingBag, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SaleNotification {
  name: string;
  city: string;
  pack: string;
  timeAgo: string;
}

const SAMPLE_SALES: SaleNotification[] = [
  { name: "Diana Carolina", city: "Medellín", pack: "Dupla Mundialista", timeAgo: "hace 2 minutos" },
  { name: "Andrés Felipe", city: "Bogotá", pack: "Tricolor Familiar", timeAgo: "hace 5 minutos" },
  { name: "Yurany", city: "Cali", pack: "Combo Favorito", timeAgo: "hace 4 minutos" },
  { name: "Guillermo León", city: "Barranquilla", pack: "1 Body Unitario", timeAgo: "hace 12 minutos" },
  { name: "Sandra Milena", city: "Bucaramanga", pack: "Dupla Mundialista (2 Bodys)", timeAgo: "hace 8 minutos" },
  { name: "Johan Steven", city: "Pereira", pack: "Tricolor Familiar + Obsequio", timeAgo: "hace 1 minuto" },
  { name: "Stefany", city: "Cartagena", pack: "Dupla Mundialista", timeAgo: "hace 6 minutos" },
  { name: "María Camila", city: "Ibagué", pack: "1 Body Selección", timeAgo: "hace 15 minutos" },
  { name: "Liliana Patricia", city: "Manizales", pack: "Dupla Mundialista", timeAgo: "hace 3 minutos" },
  { name: "Carlos Eduardo", city: "Cúcuta", pack: "Tricolor Familiar", timeAgo: "hace 9 minutos" },
];

export function SocialProof() {
  const [currentSale, setCurrentSale] = useState<SaleNotification | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    // Show first notice after 5 seconds
    const initialTimeout = setTimeout(() => {
      displayRandomSale();
    }, 5000);

    // Loop interval
    const interval = setInterval(() => {
      if (!visible) {
        displayRandomSale();
      }
    }, 18000); // Trigger every 18 seconds

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [visible]);

  const displayRandomSale = () => {
    const randomIndex = Math.floor(Math.random() * SAMPLE_SALES.length);
    setCurrentSale(SAMPLE_SALES[randomIndex]);
    setVisible(true);

    // Close notification after 6 seconds
    setTimeout(() => {
      setVisible(false);
    }, 6000);
  };

  return (
    <AnimatePresence>
      {visible && currentSale && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-6 left-6 z-50 bg-white rounded-lg p-4 shadow-lg border border-slate-200 max-w-xs md:max-w-md flex items-center gap-3.5"
        >
          {/* Rectangular badge representing Colombian energy colors */}
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-yellow via-brand-blue to-brand-red rounded-lg -z-10 p-[1.5px] scale-105"></div>
            <div className="w-11 h-11 rounded-md bg-white flex items-center justify-center text-brand-blue border border-slate-100">
              <ShoppingBag size={18} />
            </div>
          </div>

          <div className="flex-grow min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-black text-xs text-slate-900 truncate">
                {currentSale.name}
              </span>
              <span className="text-[10px] text-slate-400 font-bold">de {currentSale.city}</span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug font-medium">
              Compró: <span className="font-black text-brand-blue">{currentSale.pack}</span>
            </p>
            <div className="flex items-center justify-between mt-1.5 gap-2">
              <span className="text-[9px] text-slate-400 font-mono font-bold uppercase">{currentSale.timeAgo}</span>
              <div className="flex items-center gap-0.5 text-emerald-800 bg-emerald-500/10 border border-emerald-500/10 px-1.5 py-0.5 rounded-sm">
                <Star size={8} fill="currentColor" />
                <span className="text-[8px] font-black uppercase tracking-wider">Verificado</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
