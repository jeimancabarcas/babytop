import React, { useState } from "react";
import { OrderData } from "../types";
import { Search, Truck, ShieldCheck, Clock, CheckCircle } from "lucide-react";

export function OrderTracker() {
  const [searchCode, setSearchCode] = useState<string>("#COL-MUNDIAL");
  const [foundOrder, setFoundOrder] = useState<OrderData | null>(null);
  const [searched, setSearched] = useState<boolean>(false);

  // Simple tracking details simulation database
  const getSimulatedOrder = (code: string): OrderData | null => {
    const formatted = code.trim().toUpperCase();

    // Check localStorage first
    try {
      const stored = localStorage.getItem("colombia_baby_orders");
      if (stored) {
        const parsed: OrderData[] = JSON.parse(stored);
        const match = parsed.find(o => o.id === formatted || o.id === `#${formatted}` || `#${o.id}` === formatted);
        if (match) return match;
      }
    } catch (e) {
      console.error("Failed to parse localStorage", e);
    }

    // Default simulation for testing the feature
    if (formatted === "COL-MUNDIAL" || formatted === "#COL-MUNDIAL") {
      return {
        id: "#COL-MUNDIAL",
        name: "Clara Inés Restrepo",
        phone: "312****458",
        department: "Valle del Cauca",
        city: "Cali",
        address: "Calle 15 # 4B - 22, B/ San Fernando",
        packId: 2,
        sizeSelected: "3-6 Meses",
        paymentMethod: "cod",
        status: "en_camino",
        date: "2026-06-07",
        total: 89900,
      };
    }

    if (formatted === "COL-BOGOTA" || formatted === "#COL-BOGOTA") {
      return {
        id: "#COL-BOGOTA",
        name: "John Alexander Gómez",
        phone: "315****992",
        department: "Bogotá D.C.",
        city: "Bogotá D.C.",
        address: "La Felicidad, Calle 19 # 82",
        packId: 1,
        sizeSelected: "6-9 Meses",
        paymentMethod: "cod",
        status: "entregado",
        date: "2026-06-05",
        total: 61800, // 49900 + 11950 shipping
      };
    }

    return null;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const order = getSimulatedOrder(searchCode);
    setFoundOrder(order);
  };

  const statusSteps = [
    { label: "Procesado", desc: "Pedido confirmado", key: "procesando" },
    { label: "Preparando", desc: "Empacado e inspeccionado", key: "preparando" },
    { label: "En Camino", desc: "Despachado por Coordinadora", key: "en_camino" },
    { label: "Entregado", desc: "Recibido en tu puerta", key: "entregado" },
  ];

  const getStatusIndex = (status: string) => {
    if (status === "procesando") return 0;
    if (status === "preparando") return 1;
    if (status === "en_camino") return 2;
    if (status === "entregado") return 3;
    return 0;
  };

  return (
    <div id="rastrear" className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-brand-blue/15 text-brand-blue rounded-md">
          <Truck size={24} />
        </div>
        <div>
          <h3 className="font-display text-xl font-black text-slate-900 tracking-tight">
            Rastreador de Envío Nacional
          </h3>
          <p className="text-slate-500 text-xs">
            Ingresa tu código de pedido para ver el estado de tu despacho en tiempo real
          </p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <div className="relative flex-grow">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Ej: #COL-MUNDIAL o #COL-5824"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-mono text-xs md:text-sm text-slate-800 font-bold"
            required
          />
        </div>
        <button
          type="submit"
          className="px-6 bg-brand-blue hover:bg-[#002766] duration-200 text-white rounded-lg font-black text-xs uppercase tracking-wider transition-colors shadow-sm focus:outline-none cursor-pointer"
        >
          Buscar
        </button>
      </form>

      {searched && foundOrder && (
        <div className="border border-slate-200 bg-slate-50 rounded-xl p-5 md:p-6 transition-all animate-fade-in">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-4 mb-5">
            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Código de Rastreo</span>
              <h4 className="font-mono text-lg font-black text-brand-blue leading-none mt-1">{foundOrder.id}</h4>
            </div>
            <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1.5 text-xs text-slate-700 font-bold">
              <Clock size={14} className="text-brand-yellow" />
              <span className="text-slate-400 font-bold">Ciudad:</span>
              <span className="font-black text-slate-850 font-display">{foundOrder.city}, {foundOrder.department}</span>
            </div>
          </div>

          {/* Stepper progress bar */}
          <div className="mb-6 mt-4">
            <div className="relative flex justify-between items-center w-full">
              {/* Central horizontal line */}
              <div className="absolute top-4 left-0 right-0 h-1 bg-slate-200 -z-10"></div>
              {/* Highlight completed path */}
              <div
                className="absolute top-4 left-0 h-1 bg-gradient-to-r from-brand-blue to-brand-yellow -z-10 transition-all duration-500"
                style={{
                  width: `${(getStatusIndex(foundOrder.status) / (statusSteps.length - 1)) * 100}%`,
                }}
              ></div>

              {statusSteps.map((step, idx) => {
                const checked = idx <= getStatusIndex(foundOrder.status);
                const current = idx === getStatusIndex(foundOrder.status);

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                        current
                          ? "bg-brand-yellow text-brand-blue scale-105 shadow-sm border border-brand-blue"
                          : checked
                          ? "bg-brand-blue text-brand-yellow"
                          : "bg-white text-slate-300 border border-slate-200"
                      }`}
                    >
                      {checked ? <CheckCircle size={16} /> : <Clock size={16} />}
                    </div>
                    <span
                      className={`text-[11px] font-black mt-2 text-center tracking-tight ${
                        checked ? "text-slate-900" : "text-slate-400"
                      }`}
                    >
                      {step.label}
                    </span>
                    <span className="text-[9px] text-slate-400 hidden sm:block text-center mt-0.5">
                      {step.desc}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs text-slate-600 font-medium">
            <div className="space-y-1.5">
              <p>
                <span className="font-bold text-slate-700">Comprador:</span> {foundOrder.name}
              </p>
              <p>
                <span className="font-bold text-slate-700">Talla de Body:</span> {foundOrder.sizeSelected}
              </p>
              <p>
                <span className="font-bold text-slate-700">Dirección:</span> {foundOrder.address}
              </p>
            </div>
            <div className="space-y-1.5 md:text-right">
              <p>
                <span className="font-bold text-slate-700">Método de Pago:</span> Contra Entrega (COD)
              </p>
              <p>
                <span className="font-bold text-slate-700">Transportadora Encargada:</span> Coordinadora Mercantil
              </p>
              <p>
                <span className="font-bold text-[13px] text-slate-900">Total a Pagar en Puerta:</span>{" "}
                <span className="font-display font-black text-slate-900 text-base">
                  ${foundOrder.total.toLocaleString("es-CO")} COP
                </span>
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5 justify-center bg-emerald-500/10 text-emerald-800 py-2 px-3 rounded-lg text-[11px] font-bold border border-emerald-500/10 leading-relaxed">
            <ShieldCheck size={14} /> Tu compra cuenta con cobertura total de garantía de 10 días contra roturas o defectos de fábrica.
          </div>
        </div>
      )}

      {searched && !foundOrder && (
        <div className="bg-red-500/10 border border-red-500/15 rounded-xl p-5 text-center">
          <p className="text-sm font-bold text-red-800">
            No encontramos ningún pedido con el código "{searchCode}"
          </p>
          <p className="text-xs text-red-600 mt-1">
            Por favor verifica que esté bien escrito o introduce el código de demostración:{" "}
            <span className="font-mono font-bold">#COL-MUNDIAL</span> en el buscador para ver un ejemplo.
          </p>
        </div>
      )}

      {!searched && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-center">
          <p className="text-xs text-slate-500 font-medium">
            Prueba ingresando <span className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border">#COL-MUNDIAL</span> para evaluar la visualización del estado de entrega.
          </p>
        </div>
      )}
    </div>
  );
}
