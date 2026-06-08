import { useState } from "react";
import { FAQ_ITEMS } from "../data";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200" id="faq">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-brand-yellow/15 text-brand-blue rounded-md">
          <HelpCircle size={24} />
        </div>
        <div>
          <h3 className="font-display text-xl font-black text-slate-900 tracking-tight animate-pulse-slow">
            Preguntas Frecuentes (FAQ)
          </h3>
          <p className="text-slate-500 text-xs">
            Todo lo que necesitas saber antes de ordenar el tuyo hoy
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`border rounded-xl transition-all duration-200 ${
                isOpen ? "border-brand-blue bg-slate-50" : "border-slate-200 bg-white"
              }`}
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full text-left p-4 md:p-5 flex justify-between items-center gap-4 focus:outline-none cursor-pointer group"
              >
                <span className="font-display text-sm md:text-[15px] font-black text-slate-900 tracking-tight">
                  {faq.question}
                </span>
                <span className={`p-1 rounded-md transition-colors ${isOpen ? "bg-brand-blue text-white" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"}`}>
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-96 border-t border-slate-200" : "max-h-0"
                }`}
              >
                <div className="p-4 md:p-5 text-xs md:text-sm text-slate-700 leading-relaxed font-semibold">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
