import { useState, useEffect } from "react";
import { OrderForm } from "./components/OrderForm";
import { SizingGuide } from "./components/SizingGuide";
import { OrderTracker } from "./components/OrderTracker";
import { ReviewList } from "./components/ReviewList";
import { FAQ } from "./components/FAQ";
import { SocialProof } from "./components/SocialProof";
import { PACKS, REVIEWS } from "./data";
import { OrderData } from "./types";
import { 
  Zap, 
  ShieldCheck, 
  Truck, 
  Star, 
  Heart, 
  Sparkles, 
  CheckCircle2, 
  ShoppingBag, 
  Timer, 
  Ruler, 
  Mail, 
  Clock, 
  Award,
  ChevronRight,
  RefreshCw,
  Gift
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [selectedPackId, setSelectedPackId] = useState<number>(2); // Combo 2 Bodys default
  const [activeTab, setActiveTab] = useState<"compra" | "guia" | "rastreo" | "reseñas">("compra");
  const [recentOrder, setRecentOrder] = useState<OrderData | null>(null);

  // Gallery color State: 'yellow' | 'blue' | 'red'
  const [bodyColor, setBodyColor] = useState<"yellow" | "blue" | "red">("yellow");

  // Countdown timer State
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset countdown to mimic high-converting real dropshipping urgency
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOrderSuccess = (order: OrderData) => {
    setRecentOrder(order);
    // Scroll to success card
    setTimeout(() => {
      document.getElementById("success-banner")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Color selection mock paths or color cues
  const colorDisplayData = {
    yellow: {
      bg: "from-brand-yellow/35 via-brand-yellow/15 to-transparent",
      border: "border-brand-yellow",
      description: "Amarillo Tricolor Oficial: Inspirado en la pasión número uno de toda Colombia.",
    },
    blue: {
      bg: "from-brand-blue/35 via-brand-blue/15 to-transparent",
      border: "border-brand-blue",
      description: "Azul Profundo Alternativo: Variante elegante con detalles tricolor en el pecho.",
    },
    red: {
      bg: "from-brand-red/35 via-brand-red/15 to-transparent",
      border: "border-brand-red",
      description: "Rojo Pasión de Visitante: Ideal para destacar con fuerzas y mucha alegría.",
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-brand-yellow selection:text-brand-blue">
      
      {/* 1. Urgency Running Header Ticker */}
      <div className="bg-brand-yellow text-brand-blue text-[11px] md:text-xs font-black py-2.5 px-4 overflow-hidden relative border-b border-brand-blue/15 shadow-sm">
        <div className="whitespace-nowrap flex animate-scroll-fast gap-12 font-display uppercase tracking-widest">
          <span className="flex items-center gap-1">
            🇨🇴 OFERTA ESPECIAL DEL MUNDIAL: 50% DE DESCUENTO EN COMBOS + ENVÍO GRATIS A NIVEL NACIONAL ⚽
          </span>
          <span className="flex items-center gap-1">
            🔥 PAGO CONTRA ENTREGA EN TODO COLOMBIA: PAGAS CUANDO RECIBES EN TU CASA 🏠
          </span>
          <span className="flex items-center gap-1">
            ✨ COSTURAS ULTRA-SUAVES DE 100% ALGODÓN COLOMBIANO HIPALERGÉNICO 👶
          </span>
          <span className="flex items-center gap-1">
            🇨🇴 OFERTA ESPECIAL DEL MUNDIAL: 50% DE DESCUENTO EN COMBOS + ENVÍO GRATIS A NIVEL NACIONAL ⚽
          </span>
          <span className="flex items-center gap-1">
            🔥 PAGO CONTRA ENTREGA EN TODO COLOMBIA: PAGAS CUANDO RECIBES EN TU CASA 🏠
          </span>
          <span className="flex items-center gap-1">
            ✨ COSTURAS ULTRA-SUAVES DE 100% ALGODÓN COLOMBIANO HIPALERGÉNICO 👶
          </span>
        </div>
      </div>

      {/* 2. Elegant Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 py-4 px-4 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-yellow rounded-sm flex items-center justify-center font-bold text-brand-blue shadow-sm">
                🇨🇴
              </div>
              <span className="font-black text-xl tracking-tighter uppercase italic text-slate-900 leading-none">
                MiniSelección
              </span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black border-l border-slate-200 pl-2 ml-1 hidden sm:inline leading-none">
              GOLCITO BEBÉ
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold text-slate-500 uppercase tracking-widest">
            <button onClick={() => scrollToSection("caracteristicas")} className="hover:text-slate-900 border-b-2 border-transparent hover:border-brand-yellow pb-1 transition-all cursor-pointer">Características</button>
            <button onClick={() => scrollToSection("guia-tallas")} className="hover:text-slate-900 border-b-2 border-transparent hover:border-brand-yellow pb-1 transition-all cursor-pointer">Tallas</button>
            <button onClick={() => scrollToSection("reseñas")} className="hover:text-slate-900 border-b-2 border-brand-yellow pb-1 transition-all cursor-pointer">Opiniones</button>
            <button onClick={() => scrollToSection("garantias")} className="hover:text-slate-900 border-b-2 border-transparent hover:border-brand-yellow pb-1 transition-all cursor-pointer">Garantías</button>
            <button onClick={() => scrollToSection("faq")} className="hover:text-slate-900 border-b-2 border-transparent hover:border-brand-yellow pb-1 transition-all cursor-pointer">FAQ</button>
          </nav>

          <button
            onClick={() => scrollToSection("formulario-compra")}
            className="bg-brand-red hover:bg-[#b00e1f] text-white font-display text-xs font-black py-2.5 px-4.5 rounded-sm tracking-widest uppercase transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <ShoppingBag size={14} /> PEDIR CONTRAENTREGA
          </button>
        </div>
      </header>

      {/* 3. Hero / Main Product Pitch Section */}
      <section className="relative overflow-hidden py-12 md:py-20 px-4 md:px-8 bg-slate-50 border-b border-slate-100">
        
        {/* Decorative Geometric Background */}
        <div className="absolute inset-0 opacity-[0.06] flex flex-col pointer-events-none">
          <div className="w-full h-1/3 bg-brand-yellow"></div>
          <div className="w-full h-1/3 bg-brand-blue"></div>
          <div className="w-full h-1/3 bg-brand-red"></div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Column: Selling arguments */}
          <div className="lg:col-span-7 space-y-6 md:pr-4">
            
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase tracking-wider">En Stock - Envío Gratis</span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-4 tracking-tight">
              Body Selección <br/>
              <span className="text-brand-blue">Tricolor</span> Bebé
            </h1>

            <p className="text-slate-500 text-base md:text-lg mb-8 leading-relaxed">
              Viste a los más pequeños de la casa con el orgullo colombiana. Confeccionado en <span className="text-slate-900 font-semibold">100% Algodón Premium</span>, suave y transpirable para la piel delicada.
            </p>

            {/* Core bullets specification from requirements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-start gap-2.5">
                <div className="p-1 bg-brand-yellow/15 text-brand-blue rounded-lg mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-xs md:text-sm text-slate-800">Algodón 100% Suave y Fresco</h4>
                  <p className="text-gray-500 text-[11px] md:text-xs mt-0.5">Hipoalergénico, evita salpullidos, calor o picazón.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1 bg-brand-yellow/15 text-brand-blue rounded-lg mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-xs md:text-sm text-slate-800">Broches Resistentes</h4>
                  <p className="text-gray-500 text-[11px] md:text-xs mt-0.5">Broche inferior metálico reforzado para fácil cambio de pañal.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1 bg-brand-yellow/15 text-brand-blue rounded-lg mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-xs md:text-sm text-slate-800">Colores Vivos Duraderos</h4>
                  <p className="text-gray-500 text-[11px] md:text-xs mt-0.5">No destiñe ni decolora en la lavadora por herencia tricolor.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1 bg-brand-yellow/15 text-brand-blue rounded-lg mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-xs md:text-sm text-slate-800">Diseño Inclusivo y Elástico</h4>
                  <p className="text-gray-500 text-[11px] md:text-xs mt-0.5">Cuello expansivo para facilitar la postura sin empujar orejitas.</p>
                </div>
              </div>
            </div>

            {/* Countdown timer with red-blue-amber outlines */}
            <div className="bg-white rounded-xl p-4 border border-slate-200 max-w-lg mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-slate-700">
                <Timer size={20} className="text-brand-red animate-pulse" />
                <div>
                  <span className="font-bold text-xs uppercase text-slate-800 block">OFERTA DE HORA</span>
                  <span className="text-[10px] text-gray-500 leading-none">Termina el descuento y obsequios del mundial en:</span>
                </div>
              </div>
              <div className="flex gap-1.5 font-mono text-xs md:text-sm">
                <div className="bg-brand-red/5 text-brand-red px-2 py-1.5 rounded-lg border border-brand-red/10 text-center min-w-[42px]">
                  <span className="font-black block font-display tracking-tight">{timeLeft.hours.toString().padStart(2, "0")}</span>
                  <span className="text-[7px] uppercase font-sans">Hrs</span>
                </div>
                <div className="bg-brand-blue/5 text-brand-blue px-2 py-1.5 rounded-lg border border-brand-blue/10 text-center min-w-[42px]">
                  <span className="font-black block font-display tracking-tight">{timeLeft.minutes.toString().padStart(2, "0")}</span>
                  <span className="text-[7px] uppercase font-sans">Min</span>
                </div>
                <div className="bg-brand-yellow/5 text-brand-blue px-2 py-1.5 rounded-lg border border-brand-yellow/30 text-center min-w-[42px]">
                  <span className="font-black block font-display tracking-tight">{timeLeft.seconds.toString().padStart(2, "0")}</span>
                  <span className="text-[7px] uppercase font-sans">Seg</span>
                </div>
              </div>
            </div>

            {/* Call to action & trust summary badges */}
            <div className="pt-4 flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("formulario-compra")}
                className="w-full bg-brand-yellow hover:bg-[#ebc210] text-[#003893] font-black text-xl py-5 rounded-xl shadow-xl shadow-yellow-100 flex items-center justify-center gap-3 cursor-pointer group transition-all"
              >
                <span>¡COMPRAR AHORA!</span>
                <svg className="w-6 h-6 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-gray-500 gap-2 pl-1 bg-slate-100/50 p-3 rounded-lg border border-slate-200/40">
                <span className="flex items-center gap-1.5 text-gray-700 font-semibold">
                  <Truck size={14} className="text-brand-blue" /> Envío gratis a partir de 2 bodys
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-600" /> Paga en efectivo al despachador postal
                </span>
              </div>
            </div>

          </div>

          {/* Hero Right Column: Interactive Bodysuit Mockup Visual Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/70 relative max-w-md mx-auto w-full shadow-lg">
            
            {/* Absolute Badges on Image */}
            <div className="absolute top-4 left-4 z-10 bg-brand-yellow text-brand-blue text-[9px] font-black uppercase px-2.5 py-1 rounded-sm tracking-wider shadow-sm flex items-center gap-1">
              <Sparkles size={10} /> 100% Calidad Premium
            </div>
            
            {/* Floating Badge (Geometric Balance Theme) */}
            <div className="absolute -top-6 -right-6 bg-slate-950 text-white p-4 rounded-full w-24 h-24 flex flex-col items-center justify-center rotate-12 shadow-lg border-2 border-dashed border-white/40 z-10">
              <span className="text-[10px] uppercase font-bold text-slate-300">Edición</span>
              <span className="text-lg font-black text-brand-yellow">MUNDIAL</span>
            </div>

            {/* Beautiful customized graphic simulation of a Colombia bodysuit because image tool had quota limits */}
            <div className="relative rounded-2xl aspect-[9/10] bg-slate-50 border border-slate-100 p-4 overflow-hidden flex flex-col justify-between mb-5">
              
              {/* Product Background Layout Color Shift */}
              <div className={`absolute inset-0 bg-gradient-to-br ${colorDisplayData[bodyColor].bg} opacity-15 transition-all duration-500`}></div>
              
              {/* Central stylized model display vector */}
              <div className="my-auto flex flex-col items-center justify-center relative py-6">
                
                {/* Yellow/Blue/Red Colorized Body Illustration mock */}
                <div className={`relative w-48 h-64 rounded-b-[4rem] rounded-t-3xl border-4 ${bodyColor === 'yellow' ? 'bg-brand-yellow border-brand-yellow' : bodyColor === 'blue' ? 'bg-brand-blue border-brand-blue' : 'bg-brand-red border-brand-red'} shadow-lg p-3 transition-all duration-500 flex flex-col justify-between`}>
                  
                  {/* Shoulders detail */}
                  <div className="absolute -top-3 left-4 right-4 h-4 bg-inherit border-x-4 border-t-4 border-inherit rounded-t-xl"></div>
                  
                  {/* Colombia National Flag Badge on left chest */}
                  <div className="flex justify-between items-start mt-1">
                    <div className="w-10 h-6 border-2 border-white/80 rounded shadow-sm flex flex-col">
                      <div className="bg-amber-400 h-1/2 w-full"></div>
                      <div className="bg-blue-600 h-1/4 w-full"></div>
                      <div className="bg-red-600 h-1/4 w-full"></div>
                    </div>
                    {/* Tiny retro numbers or soccer brand detail */}
                    <div className="font-display font-black text-[10px] text-white/50 tracking-wider">
                      COLOMBIA
                    </div>
                  </div>

                  {/* Central gorgeous Colombia soccer crest emblem */}
                  <div className="flex flex-col items-center my-auto">
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center border-2 border-amber-400 shadow-md">
                      <span className="font-display font-black text-amber-950 text-[26px]">🇨🇴</span>
                    </div>
                    
                    <div className="mt-2 text-center">
                      <span className="font-display text-[10px] font-black tracking-widest text-slate-950 bg-white/70 px-2 py-0.5 rounded-full uppercase leading-none block">
                        MI PRIMER MUNDIAL
                      </span>
                    </div>
                  </div>

                  {/* Body snaps / broches simulated circles at the very bottom */}
                  <div className="flex justify-center gap-4 mb-1">
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-300/80 border-2 border-slate-500/10 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500/50 block"></span>
                    </div>
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-300/80 border-2 border-slate-500/10 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500/50 block"></span>
                    </div>
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-300/80 border-2 border-slate-500/10 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500/50 block"></span>
                    </div>
                  </div>
                </div>

                {/* Ground reflection shadow */}
                <div className="w-40 h-3 bg-gray-900/10 rounded-full blur-md mt-4"></div>
              </div>

              {/* Specifications labels overlayed */}
              <div className="flex justify-between items-center bg-white/80 backdrop-blur-sm p-2 rounded-xl border border-gray-100 text-[10px] text-gray-500 z-10">
                <span className="font-semibold text-slate-800">Modelo Seleccionable:</span>
                <span className="uppercase font-bold text-amber-600 font-display">Tricolor {bodyColor}</span>
              </div>
            </div>

            {/* Colors picker to see color adjustments */}
            <div className="space-y-2 mb-4">
              <span className="text-xs font-bold text-gray-700 block text-center uppercase tracking-wider">
                1. Selecciona un color de la Selección
              </span>
              <div className="flex justify-center gap-3">
                {/* Yellow color option */}
                <button
                  onClick={() => setBodyColor("yellow")}
                  className={`w-10 h-10 rounded-full bg-amber-400 border-2 transition-all p-0.5 ${
                    bodyColor === "yellow" ? "border-slate-800 scale-110 shadow-md" : "border-transparent"
                  }`}
                  title="Body Amarillo"
                >
                  <div className="w-full h-full rounded-full bg-amber-400 border border-white"></div>
                </button>
                {/* Blue color option */}
                <button
                  onClick={() => setBodyColor("blue")}
                  className={`w-10 h-10 rounded-full bg-blue-600 border-2 transition-all p-0.5 ${
                    bodyColor === "blue" ? "border-slate-800 scale-110 shadow-md" : "border-transparent"
                  }`}
                  title="Body Azul"
                >
                  <div className="w-full h-full rounded-full bg-blue-600 border border-white"></div>
                </button>
                {/* Red color option */}
                <button
                  onClick={() => setBodyColor("red")}
                  className={`w-10 h-10 rounded-full bg-red-600 border-2 transition-all p-0.5 ${
                    bodyColor === "red" ? "border-slate-800 scale-110 shadow-md" : "border-transparent"
                  }`}
                  title="Body Rojo"
                >
                  <div className="w-full h-full rounded-full bg-red-600 border border-white"></div>
                </button>
              </div>
              <p className="text-[11px] text-gray-500 text-center leading-snug transition-all px-2 italic">
                {colorDisplayData[bodyColor].description}
              </p>
            </div>

            {/* Quick Sizing overview */}
            <div className="border-t border-gray-100 pt-3.5 flex justify-between items-center text-xs">
              <span className="text-gray-500">Tallas Disponibles:</span>
              <div className="flex gap-1">
                {["0-3m", "3-6m", "6-9m", "9-12m", "12-18m"].map((sz) => (
                  <span key={sz} className="bg-gray-100 font-bold px-1.5 py-0.5 rounded text-[10px] text-gray-600">
                    {sz}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Colombia colors ribbon */}
      <div className="grid grid-cols-3 h-2 w-full select-none">
        <div className="bg-brand-yellow"></div>
        <div className="bg-brand-blue"></div>
        <div className="bg-brand-red"></div>
      </div>

      {/* 5. Feature Benefits grid section */}
      <section id="caracteristicas" className="py-16 px-4 md:px-8 bg-slate-100/50">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-black text-brand-red uppercase tracking-widest block mb-2">
              LA PASIÓN EN SU MÁXIMA CALIDAD
            </span>
            <h2 className="font-display text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Diseño Pensado 100% en el Bebé y en Papá
            </h2>
            <p className="text-slate-500 text-sm mt-3 leading-relaxed">
              No dejes que tu bebé se quede afuera del fervor del mundial. Elaborado con los mejores estándares para proteger su crecimiento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Box 1 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-brand-blue transition-all duration-300 space-y-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700">
                🌾
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-black text-base text-slate-900">Algodón Genuino</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Fabricado sobre base de algodón 100% hipoalergénico. Fibra ideal para climas calientes o fríos que respira de forma orgánica.
                </p>
              </div>
            </div>

            {/* Box 2 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-brand-blue transition-all duration-300 space-y-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                <Zap size={18} />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-black text-base text-slate-900">Broches de Metal</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  3 hebillas de broche súper resistentes al moho e tirones en las piernas, lo que agiliza el cambio de pañales en segundos.
                </p>
              </div>
            </div>

            {/* Box 3 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-brand-blue transition-all duration-300 space-y-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                <RefreshCw size={18} />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-black text-base text-slate-900">Escudo y Estampado</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Diseñado utilizando técnicas de sublimación y screen tacto cero. El diseño no acartona ni ralla por la parte interna del body.
                </p>
              </div>
            </div>

            {/* Box 4 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-brand-blue transition-all duration-300 space-y-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                <Gift size={18} />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-black text-base text-slate-900">Obsequio Mundial</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Por la compra del combo familiar de 3 bodys te regalamos un accesorio oficial de Colombia (un juguetito de felpa o sonajero).
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. Success order notification Area */}
      <AnimatePresence>
        {recentOrder && (
          <section id="success-banner" className="py-8 px-4 md:px-8 bg-gradient-to-br from-indigo-900 to-slate-900 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-600/10 -z-10 animate-pulse-slow"></div>
            <div className="max-w-4xl mx-auto rounded-3xl p-6 md:p-8 bg-white/5 backdrop-blur-md border border-white/20 relative shadow-2xl">
              
              <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
                <div className="space-y-2 text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold font-display uppercase tracking-wider">
                    <CheckCircle2 size={14} /> ¡PEDIDO RECIBIDO EXITOSAMENTE!
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-black text-white tracking-tight">
                    ¡Gracias por tu compra, {recentOrder.name}! 🇨🇴
                  </h3>
                  <p className="text-gray-300 text-xs md:text-sm max-w-xl">
                    Hemos registrado tu pedido con código tracking <strong className="font-mono text-orange-400">{recentOrder.id}</strong>. Nuestro equipo se contactará a tu celular {recentOrder.phone} para confirmar el despacho por Coordinadora.
                  </p>
                  <p className="text-amber-400 text-xs font-semibold">
                    Recuerda pagar la suma de ${recentOrder.total.toLocaleString("es-CO")} COP únicamente cuando recibas el paquete en {recentOrder.address}, {recentOrder.city}.
                  </p>
                </div>

                <div className="flex-shrink-0 flex flex-col gap-2.5 w-full md:w-auto">
                  <button
                    onClick={() => {
                      // Switch to tracking tab and scroll down
                      setActiveTab("rastreo");
                      scrollToSection("tabs-interactive-section");
                    }}
                    className="px-6 py-3.5 bg-amber-400 hover:bg-amber-500 text-amber-950 font-display font-black text-xs rounded-xl transition-all shadow-lg shadow-amber-400/20 text-center uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Truck size={14} /> Rastrear mi pedido
                  </button>
                  <button
                    onClick={() => setRecentOrder(null)}
                    className="px-6 py-2 border border-white/25 hover:bg-white/5 text-white font-display text-[11px] font-bold rounded-xl transition-all text-center cursor-pointer"
                  >
                    Cerrar notificación
                  </button>
                </div>
              </div>

            </div>
          </section>
        )}
      </AnimatePresence>

      {/* 7. Interactive Modules Center Tabs */}
      <section id="tabs-interactive-section" className="py-12 md:py-16 px-4 md:px-8 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          
          {/* Custom Tabs Navigation (Yellow / Blue details) */}
          <div className="flex flex-wrap gap-2 md:gap-3 bg-slate-100 p-2 rounded-xl mb-8 max-w-3xl mx-auto justify-center border border-slate-200">
            
            <button
              onClick={() => setActiveTab("compra")}
              className={`px-5 py-3 rounded-lg transition-all duration-300 font-display text-xs md:text-sm font-black flex items-center gap-1.5 cursor-pointer uppercase tracking-wider ${
                activeTab === "compra"
                  ? "bg-brand-yellow text-brand-blue shadow-sm border border-brand-blue/10 scale-[1.02]"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <ShoppingBag size={15} /> Realizar Pedido
            </button>

            <button
              onClick={() => setActiveTab("guia")}
              className={`px-5 py-3 rounded-lg transition-all duration-300 font-display text-xs md:text-sm font-black flex items-center gap-1.5 cursor-pointer uppercase tracking-wider ${
                activeTab === "guia"
                  ? "bg-brand-yellow text-brand-blue shadow-sm border border-brand-blue/10 scale-[1.02]"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Ruler size={15} /> Guía de Tallas
            </button>

            <button
              onClick={() => setActiveTab("rastreo")}
              className={`px-5 py-3 rounded-lg transition-all duration-300 font-display text-xs md:text-sm font-black flex items-center gap-1.5 cursor-pointer uppercase tracking-wider ${
                activeTab === "rastreo"
                  ? "bg-brand-yellow text-brand-blue shadow-sm border border-brand-blue/10 scale-[1.02]"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Truck size={15} /> Rastrear Despacho
            </button>

            <button
              onClick={() => setActiveTab("reseñas")}
              className={`px-5 py-3 rounded-lg transition-all duration-300 font-display text-xs md:text-sm font-black flex items-center gap-1.5 cursor-pointer uppercase tracking-wider ${
                activeTab === "reseñas"
                  ? "bg-brand-yellow text-brand-blue shadow-sm border border-brand-blue/10 scale-[1.02]"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Star size={15} /> Opiniones ({REVIEWS.length + (recentOrder ? 1 : 0)})
            </button>

          </div>

          {/* Tab Contents Frame */}
          <div className="max-w-4xl mx-auto">
            {activeTab === "compra" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 gap-8">
                  <OrderForm
                    selectedPackId={selectedPackId}
                    onOrderSuccess={handleOrderSuccess}
                  />
                  {/* Sizing widget shown as secondary help below the form */}
                  <div className="mt-4">
                    <SizingGuide />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "guia" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <SizingGuide />
              </motion.div>
            )}

            {activeTab === "rastreo" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <OrderTracker />
              </motion.div>
            )}

            {activeTab === "reseñas" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ReviewList />
              </motion.div>
            )}
          </div>

        </div>
      </section>

      {/* 8. Colombia colors ribbon */}
      <div className="grid grid-cols-3 h-2 w-full select-none">
        <div className="bg-brand-yellow"></div>
        <div className="bg-brand-blue"></div>
        <div className="bg-brand-red"></div>
      </div>

      {/* 9. Warranties & Guarantees specifications from prompt requirements */}
      <section id="garantias" className="py-20 px-4 md:px-8 bg-slate-900 text-white relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-black text-brand-yellow uppercase tracking-widest block mb-2">
              POLÍTICAS DE RESPALDO TOTAL
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Cuentas con 10 Días de Garantías de Hierro 🤝
            </h2>
            <p className="text-slate-400 text-xs md:text-sm mt-3 leading-relaxed">
              Para nosotros, tu tranquilidad como padre o dador de regalos es primordial. Si ocurre cualquiera de los siguientes percances, nos encargamos del costo de reposición:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Guarantee 1 */}
            <div className="bg-slate-950 border border-slate-800/85 hover:border-brand-yellow/40 transition-colors p-6 rounded-xl flex flex-col justify-between space-y-4">
              <div className="text-brand-yellow font-black text-xl italic">10 DÍAS</div>
              <div className="space-y-2">
                <h4 className="font-display font-black text-base text-white uppercase tracking-wider">Producto Incompleto</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Si te llega un combo de bodys y falta alguno o algún obsequio por error de empaque, te enviamos el faltante gratis.
                </p>
              </div>
            </div>

            {/* Guarantee 2 */}
            <div className="bg-slate-950 border border-slate-800/85 hover:border-brand-blue/40 transition-colors p-6 rounded-xl flex flex-col justify-between space-y-4">
              <div className="text-brand-blue font-black text-xl italic">10 DÍAS</div>
              <div className="space-y-2">
                <h4 className="font-display font-black text-base text-white uppercase tracking-wider">Mal Funcionamiento</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Si los broches inferiores no ajustan de manera correcta o las costuras se desprenden repentinamente en los primeros días.
                </p>
              </div>
            </div>

            {/* Guarantee 3 */}
            <div className="bg-slate-950 border border-slate-800/85 hover:border-brand-red/40 transition-colors p-6 rounded-xl flex flex-col justify-between space-y-4">
              <div className="text-brand-red font-black text-xl italic">10 DÍAS</div>
              <div className="space-y-2">
                <h4 className="font-display font-black text-base text-white uppercase tracking-wider">Producto Roto</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Si la transportadora maltrata el paquete y el body llega rasgado o con roturas previas a su colocación.
                </p>
              </div>
            </div>

            {/* Guarantee 4 - Golden Box */}
            <div className="bg-brand-yellow text-brand-blue p-6 rounded-xl flex flex-col justify-center items-center text-center space-y-3.5 shadow-lg border-2 border-brand-yellow">
              <div className="font-black text-xl italic tracking-tight uppercase">GARANTÍA TOTAL</div>
              <div className="space-y-2">
                <h4 className="font-display font-black text-xs uppercase tracking-widest text-[#003893]">Compra 100% Segura</h4>
                <p className="text-brand-blue/90 text-xs font-semibold leading-relaxed">
                  ¿Talla o color diferente a tu pedido? Hacemos el cambio inmediato sin trámites absurdos ni demoras innecesarias.
                </p>
              </div>
            </div>

          </div>

          <div className="mt-14 bg-white/5 rounded-2xl border border-white/10 p-5 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇨🇴</span>
              <div>
                <span className="text-xs text-brand-yellow uppercase font-black block font-display tracking-wider">Industria de Calidad</span>
                <p className="text-xs text-gray-300">Apoya la costura hecha en Colombia elaborada con fibras puras locales de Medellín.</p>
              </div>
            </div>
            <button
              onClick={() => scrollToSection("formulario-compra")}
              className="px-5 py-3 bg-brand-red hover:bg-[#b00e1f] text-white font-display text-xs font-black rounded-sm transition-all shadow-md cursor-pointer uppercase tracking-wider"
            >
              Comprar Protegido
            </button>
          </div>

        </div>
      </section>

      {/* 10. FAQ Accordions Area */}
      <section className="py-16 px-4 md:px-8 bg-slate-50/50">
        <div className="max-w-4xl mx-auto">
          <FAQ />
        </div>
      </section>

      {/* 11. Final Urgancy Callout */}
      <section className="py-12 px-4 md:px-8 bg-gradient-to-r from-amber-400 to-amber-300 text-amber-950 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="font-display text-3xl font-black leading-tight">
            ¿Listo para ver a tu campeón alentar a la Sele? ⚽🇨🇴
          </h2>
          <p className="text-xs md:text-sm font-semibold text-amber-900 max-w-xl mx-auto">
            Aprovecha la temporada mundialista. Obtén tela 100% hipoalergénica con las garantías que mereces. Envío gratis a nivel nacional comprando más de 1 unidad.
          </p>
          <div className="pt-2 flex justify-center flex-wrap gap-3">
            {PACKS.slice(0, 2).map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedPackId(p.id);
                  scrollToSection("formulario-compra");
                }}
                className={`px-5 py-3 rounded-xl font-display text-xs font-bold transition-all shadow-sm cursor-pointer ${
                  p.id === 2
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-amber-950 text-white hover:bg-amber-900"
                }`}
              >
                Pedir {p.itemsCount <= 1 ? "1 Body" : `Combo (${p.itemsCount} Bodys)`} • ${p.price.toLocaleString("es-CO")} COP
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Footer with Contact Details & Trust logos */}
      <footer className="bg-slate-900 text-gray-500 py-12 px-4 md:px-8 text-xs border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2 text-white">
              <span className="text-xl">🇨🇴</span>
              <span className="font-display font-black tracking-tight text-sm">GOLCITO BEBÉ</span>
            </div>
            <p className="text-[11px] leading-relaxed text-gray-400">
              Somos distribuidores nacionales autorizados de bodys para bebés con diseño exclusivo tricolor. Promovemos el orgullo colombiano con la mayor protección para tu pequeño estrella.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-gray-300">
              <Mail size={14} className="text-amber-400" />
              <span>Soporte dropshipping: </span>
              <a href="mailto:jeimancabarcas@gmail.com" className="hover:underline text-white font-mono">
                jeimancabarcas@gmail.com
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">
              Garantía de Satisfacción
            </h4>
            <ul className="space-y-1 text-gray-400">
              <li>• Producto incompleto o con rotura en el viaje.</li>
              <li>• Mal funcionamiento de broches metálicos.</li>
              <li>• Producto diferente al solicitado en talla.</li>
              <li>• Cambios rápidos sin trabas en los primeros 10 días.</li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 md:text-right">
            <div>
              <span className="font-display text-[10px] text-gray-400 block font-bold uppercase tracking-widest">
                Colombia Dropshipping Logística
              </span>
              <span className="text-[11px] text-gray-300 block font-semibold mt-1">
                Servicio Operado con: Coordinadora Mercantil, Servientrega y Envía Col
              </span>
            </div>
            <div className="flex justify-start md:justify-end gap-2 text-[20px] filter grayscale opacity-45">
              <span>📦</span>
              <span>🚚</span>
              <span>🛡️</span>
            </div>
            <p className="text-[10px] text-gray-500 leading-none">
              &copy; {new Date().getFullYear()} Golcito Bebé. Reservados todos los derechos.
            </p>
          </div>

        </div>
      </footer>

      {/* Social Proof Notifications Trigger */}
      <SocialProof />

    </div>
  );
}
