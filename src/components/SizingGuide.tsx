import React, { useState } from "react";
import { SIZES } from "../data";
import { Ruler, Sparkles } from "lucide-react";

export function SizingGuide() {
  const [ageRange, setAgeRange] = useState<number>(3); // Slider value 0-18
  const [babyWeight, setBabyWeight] = useState<string>("");
  const [babyHeight, setBabyHeight] = useState<string>("");
  const [recommendedSize, setRecommendedSize] = useState<string | null>(null);

  const calculateSize = (e: React.FormEvent) => {
    e.preventDefault();
    const weight = parseFloat(babyWeight);
    const height = parseFloat(babyHeight);

    let match = "";

    if (!isNaN(weight)) {
      if (weight <= 5.5) match = "0-3 Meses";
      else if (weight <= 7.5) match = "3-6 Meses";
      else if (weight <= 9.2) match = "6-9 Meses";
      else if (weight <= 11.0) match = "9-12 Meses";
      else match = "12-18 Meses";
    } else if (!isNaN(height)) {
      if (height <= 60) match = "0-3 Meses";
      else if (height <= 67) match = "3-6 Meses";
      else if (height <= 72) match = "6-9 Meses";
      else if (height <= 78) match = "9-12 Meses";
      else match = "12-18 Meses";
    } else {
      // Use age fallback
      if (ageRange <= 3) match = "0-3 Meses";
      else if (ageRange <= 6) match = "3-6 Meses";
      else if (ageRange <= 9) match = "6-9 Meses";
      else if (ageRange <= 12) match = "9-12 Meses";
      else match = "12-18 Meses";
    }

    setRecommendedSize(match);
  };

  // Get size recommended based on slider directly
  const getSliderRecommended = (val: number) => {
    if (val <= 3) return "0-3 Meses";
    if (val <= 6) return "3-6 Meses";
    if (val <= 9) return "6-9 Meses";
    if (val <= 12) return "9-12 Meses";
    return "12-18 Meses";
  };

  const currentSliderRecommended = getSliderRecommended(ageRange);

  return (
    <div id="guia-tallas" className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-brand-yellow/20 text-brand-blue rounded-md">
          <Ruler size={24} />
        </div>
        <div>
          <h3 className="font-display text-xl font-black text-slate-900 tracking-tight">
            Guía de Tallas Inteligente
          </h3>
          <p className="text-slate-500 text-xs">
            Selecciona la talla perfecta para que tu bebé esté súper cómodo
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Tabla de Tallas */}
        <div className="lg:col-span-7">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead>
                <tr className="border-b border-gray-100 font-display text-xs text-gray-400">
                  <th className="py-3 px-2">Talla Recom.</th>
                  <th className="py-3 px-2">Edad Bebé</th>
                  <th className="py-3 px-2">Peso Estimado</th>
                  <th className="py-3 px-2">Estatura</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {SIZES.map((s) => {
                  const isHighlighted =
                    recommendedSize === s.label ||
                    (!recommendedSize && currentSliderRecommended === s.label);
                  return (
                    <tr
                      key={s.label}
                      className={`transition-colors duration-200 ${
                        isHighlighted
                          ? "bg-brand-yellow/10 border-l-4 border-brand-yellow font-black text-slate-900"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <td className="py-3.5 px-2 font-display">{s.label}</td>
                      <td className="py-3.5 px-2">{s.age}</td>
                      <td className="py-3.5 px-2 text-xs">{s.weightRange}</td>
                      <td className="py-3.5 px-2 text-xs">{s.heightRange}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4 leading-relaxed italic">
            * Nota: El algodón 100% es flexible, pero si tu campeón está en el límite superior de peso o estatura, siempre es ideal escoger una talla adicional para que le dure más tiempo.
          </p>
        </div>

        {/* Right column: Calculadora interactiva */}
        <div className="lg:col-span-5 bg-slate-50 rounded-xl p-5 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="p-1.5 bg-brand-yellow text-brand-blue font-display text-[10px] font-black rounded-sm tracking-wider">
                CALCULADORA
              </span>
              <h4 className="font-display text-sm font-bold text-slate-800">
                Encuentra la Talla Ideal
              </h4>
            </div>

            <form onSubmit={calculateSize} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 flex justify-between">
                  <span>Edad del Bebé ({ageRange} Meses)</span>
                  <span className="text-brand-blue font-bold font-display">Talla: {currentSliderRecommended}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="18"
                  value={ageRange}
                  onChange={(e) => {
                    setAgeRange(parseInt(e.target.value));
                    setRecommendedSize(null); // Clear manual estimation
                  }}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>Recién Nacido</span>
                  <span>6m</span>
                  <span>12m</span>
                  <span>18m</span>
                  <span>Creciendo</span>
                </div>
              </div>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-dashed border-gray-200"></div>
                <span className="flex-shrink mx-3 text-xs text-gray-450 font-medium">O ingresa un dato exacto</span>
                <div className="flex-grow border-t border-dashed border-gray-200"></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Peso (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ej. 6.5"
                    value={babyWeight}
                    onChange={(e) => {
                      setBabyWeight(e.target.value);
                      if (e.target.value) setBabyHeight(""); // prioritize weight
                    }}
                    className="w-full text-xs px-3 py-2 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Estatura (cm)
                  </label>
                  <input
                    type="number"
                    step="1"
                    placeholder="Ej. 64"
                    value={babyHeight}
                    onChange={(e) => {
                      setBabyHeight(e.target.value);
                      if (e.target.value) setBabyWeight(""); // prioritize height
                    }}
                    className="w-full text-xs px-3 py-2 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-brand-blue text-white hover:bg-[#002766] duration-200 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all text-center"
              >
                <Sparkles size={14} className="text-brand-yellow" /> Estimación Precisa
              </button>
            </form>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 bg-brand-yellow/15 rounded-lg p-3 text-center">
            <span className="text-[10px] text-brand-blue/70 uppercase tracking-widest block font-bold leading-none mb-1">Talla Sugerida</span>
            <span className="font-display text-2xl font-black text-brand-blue block">
              {recommendedSize || currentSliderRecommended}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
