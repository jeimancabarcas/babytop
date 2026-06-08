import React, { useState, useEffect } from "react";
import { PACKS, SIZES, COLOMBIAN_TERRITORI } from "../data";
import { OrderData, Pack } from "../types";
import { ShoppingBag, CreditCard, ChevronRight, Check, CheckCircle2, ShieldCheck, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

interface OrderFormProps {
  onOrderSuccess: (order: OrderData) => void;
  selectedPackId: number;
}

export function OrderForm({ onOrderSuccess, selectedPackId }: OrderFormProps) {
  // Main form states
  const [packId, setPackId] = useState<number>(selectedPackId);
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [selectedDept, setSelectedDept] = useState<string>("Antioquia");
  const [selectedCity, setSelectedCity] = useState<string>("Medellín");
  const [address, setAddress] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "nequi">("cod");

  // Sizings for each item purchased (up to 3 items)
  const [itemSizes, setItemSizes] = useState<string[]>(["6-9 Meses", "3-6 Meses", "0-3 Meses"]);

  // Selected colors for each item (up to 3 items)
  const [itemColors, setItemColors] = useState<("yellow" | "blue" | "red")[]>(["yellow", "blue", "red"]);

  // Errors state
  const [phoneError, setPhoneError] = useState<string>("");

  // Sync prop with local state when requested from upper components
  useEffect(() => {
    setPackId(selectedPackId);
  }, [selectedPackId]);

  // Handle department changes and reset default city
  const handleDeptChange = (deptName: string) => {
    setSelectedDept(deptName);
    const departmentObj = COLOMBIAN_TERRITORI.find((d) => d.department === deptName);
    if (departmentObj && departmentObj.cities.length > 0) {
      setSelectedCity(departmentObj.cities[0]);
    } else {
      setSelectedCity("");
    }
  };

  const selectedPack = PACKS.find((p) => p.id === packId) || PACKS[1];
  const totalAmount = selectedPack.price + selectedPack.shippingCost;

  // Render city lists for current department
  const filteredCities = COLOMBIAN_TERRITORI.find(
    (d) => d.department === selectedDept
  )?.cities || [];

  const handlePhoneChange = (val: string) => {
    // Only allow numbers
    const cleanVal = val.replace(/\D/g, "");
    if (cleanVal.length <= 10) {
      setPhone(cleanVal);
      if (cleanVal.length > 0 && cleanVal.length < 10) {
        setPhoneError("El número celular en Colombia debe tener 10 dígitos (Ej: 3001234567)");
      } else {
        setPhoneError("");
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (phone.length !== 10) {
      setPhoneError("Por favor ingresa un número celular de 10 dígitos válido");
      return;
    }

    // Capture the selected colors & sizes for the items in the current package
    const finalSizesLabel = Array.from({ length: selectedPack.itemsCount })
      .map((_, i) => {
        const colorName = itemColors[i] === "yellow" ? "Amarillo" : itemColors[i] === "blue" ? "Azul" : "Rojo";
        return `Body #${i + 1}: ${colorName} (${itemSizes[i]})`;
      })
      .join(" + ");

    // Generate random order id e.g. #COL-4829
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `#COL-${randomNum}`;

    const newOrder: OrderData = {
      id: orderId,
      name: name,
      phone: phone,
      department: selectedDept,
      city: selectedCity,
      address: address,
      notes: notes,
      sizeSelected: finalSizesLabel,
      packId: packId,
      paymentMethod: paymentMethod,
      status: "procesando",
      date: new Date().toISOString().split("T")[0],
      total: totalAmount,
    };

    // Store order in localStorage to enable tracking
    try {
      const stored = localStorage.getItem("colombia_baby_orders");
      const currentOrders: OrderData[] = stored ? JSON.parse(stored) : [];
      currentOrders.push(newOrder);
      localStorage.setItem("colombia_baby_orders", JSON.stringify(currentOrders));
    } catch (err) {
      console.error("Error storing order", err);
    }

    onOrderSuccess(newOrder);
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200" id="formulario-compra">
      <div className="flex border-b border-slate-100 pb-5 mb-6 justify-between items-center">
        <div>
          <span className="inline-block bg-brand-red text-white font-display text-[10px] font-black px-2.5 py-1 rounded-sm mb-2 tracking-wider">
            ⚡ COMPRA SEGURA CONTRAENTREGA
          </span>
          <h3 className="font-display text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Pide en 1 Minuto
          </h3>
          <p className="text-slate-500 text-xs">
            ¡Llena los datos abajo y pagas solo cuando recibas el body en casa!
          </p>
        </div>
        <div className="p-3 bg-brand-yellow/20 text-brand-blue rounded-md hidden md:block">
          <ShoppingBag size={24} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Paquete de Oferta */}
        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
            1. Elige tu Oferta Mundialista
          </label>
          <div className="space-y-3">
            {PACKS.map((p) => {
              const isSelected = p.id === packId;
              return (
                <div
                  key={p.id}
                  onClick={() => setPackId(p.id)}
                  className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    isSelected
                      ? "ring-2 ring-brand-blue/10 border-brand-blue bg-brand-yellow/5"
                      : "border-slate-100 hover:border-slate-200"
                  }`}
                >
                  {p.badge && (
                    <span className="absolute -top-2.5 right-4 bg-brand-red text-[10px] font-black uppercase text-white px-2.5 py-0.5 rounded-sm shadow-sm">
                      {p.badge}
                    </span>
                  )}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center ${
                        isSelected
                          ? "border-brand-blue bg-brand-blue text-brand-yellow"
                          : "border-gray-300"
                      }`}
                    >
                      {isSelected && <Check size={12} className="stroke-[3]" />}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-baseline">
                        <span className="font-display font-black text-slate-900 text-[14px]">
                          {p.name}
                        </span>
                        <div className="text-right">
                          <span className="text-[12px] text-gray-400 line-through mr-1.5 block md:inline">
                            ${p.oldPrice.toLocaleString("es-CO")}
                          </span>
                          <span className="text-[16px] font-black font-display text-slate-950">
                            ${p.price.toLocaleString("es-CO")} COP
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{p.description}</p>
                      <p className="text-[10px] font-bold text-brand-blue mt-1 bg-brand-blue/10 px-2 py-0.5 rounded-sm inline-block">
                        {p.rawPriceLabel}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Personalizar los Bodys */}
        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
            2. Personaliza tus Bodys (Color y Talla)
          </label>
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed font-bold">
              Elige el color y la talla para cada body de tu paquete promocional:
            </p>

            {Array.from({ length: selectedPack.itemsCount }).map((_, i) => {
              return (
                <div key={i} className="space-y-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="text-xs font-extrabold text-slate-950 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-brand-blue text-brand-yellow font-display font-black text-[10px] flex items-center justify-center">
                        {i + 1}
                      </span>
                      BODY #{i + 1}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Selección
                    </span>
                  </div>

                  {/* Color choose layout */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">
                      Versión o Color:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const newColors = [...itemColors];
                          newColors[i] = "yellow";
                          setItemColors(newColors);
                        }}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                          itemColors[i] === "yellow"
                            ? "bg-amber-400 text-amber-950 border-amber-500 ring-2 ring-amber-300"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-white block"></span>
                        Amarillo
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const newColors = [...itemColors];
                          newColors[i] = "blue";
                          setItemColors(newColors);
                        }}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                          itemColors[i] === "blue"
                            ? "bg-blue-600 text-white border-blue-700 ring-2 ring-blue-400"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-600 border border-white block"></span>
                        Azul
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const newColors = [...itemColors];
                          newColors[i] = "red";
                          setItemColors(newColors);
                        }}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                          itemColors[i] === "red"
                            ? "bg-brand-red text-white border-red-700 ring-2 ring-red-400"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-brand-red border border-white block"></span>
                        Rojo
                      </button>
                    </div>
                  </div>

                  {/* Size choose layout */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">
                      Talla Estimada:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {SIZES.map((size) => {
                        const isSelected = itemSizes[i] === size.label;
                        return (
                          <button
                            key={size.label}
                            type="button"
                            onClick={() => {
                              const newSizes = [...itemSizes];
                              newSizes[i] = size.label;
                              setItemSizes(newSizes);
                            }}
                            className={`px-2.5 py-1.5 rounded-md text-xs font-bold cursor-pointer transition-all ${
                              isSelected
                                ? "bg-brand-yellow text-brand-blue font-black border border-brand-blue/20 shadow-sm"
                                : "bg-slate-100 text-slate-600 border border-slate-200/50 hover:bg-slate-200"
                            }`}
                          >
                            {size.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Datos de Despacho */}
        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
            3. Datos de Envío Contra Entrega
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nombre */}
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Nombre y Apellido que recibe
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Carolina Gómez"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs md:text-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
              />
            </div>

            {/* Teléfono Celular */}
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Celular de contacto (Coordinadora te llamará para entregar)
              </label>
              <input
                type="tel"
                required
                placeholder="Ej. 3105556677"
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                className="w-full text-xs md:text-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all font-mono"
              />
              {phoneError && (
                <p className="text-brand-red text-[10px] mt-1 font-bold">{phoneError}</p>
              )}
            </div>

            {/* Departamento */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Departamento
              </label>
              <select
                value={selectedDept}
                onChange={(e) => handleDeptChange(e.target.value)}
                className="w-full text-xs md:text-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all font-sans"
              >
                {COLOMBIAN_TERRITORI.map((dept) => (
                  <option key={dept.department} value={dept.department}>
                    {dept.department}
                  </option>
                ))}
              </select>
            </div>

            {/* Ciudad */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Ciudad / Municipio
              </label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full text-xs md:text-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all font-sans"
              >
                {filteredCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Dirección */}
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Dirección exacta (Incluye Barrio, Apto o Conjunto)
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Calle 10 # 5-20 interior 4 apto 302, Barrio Las Palmas"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full text-xs md:text-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
              />
            </div>

            {/* Notas opcionales */}
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Indicaciones adicionales para la transportadora (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. Dejar de mañana, si no contesto por favor llamar a la portería"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full text-xs md:text-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* Step 4: Método de pago */}
        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
            4. Método de Pago Único y Garantizado
          </label>
          <div className="p-4 rounded-xl border border-emerald-250 bg-emerald-50/55 flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 font-bold mt-0.5 animate-pulse">
              💰
            </div>
            <div>
              <span className="font-display font-black text-xs uppercase block text-emerald-950">
                Pago Contra Entrega (Efectivo al Recibir)
              </span>
              <p className="text-[11px] text-emerald-800 font-medium leading-relaxed mt-1">
                Para tu máxima tranquilidad, solo aceptamos pagos por contra entrega. **No debes pagar nada por anticipado.** Pagas en efectivo directamente al repartidor de la transportadora (Coordinadora/Servientrega/Envía) al momento de recibir tus bodys en tu hogar o trabajo.
              </p>
            </div>
          </div>
        </div>

        {/* Resumen final */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2 text-xs">
          <div className="flex justify-between text-slate-600 font-medium">
            <span>Subtotal de Bodys:</span>
            <span>${selectedPack.price.toLocaleString("es-CO")} COP</span>
          </div>
          <div className="flex justify-between text-slate-600 font-medium">
            <span>Costo de Envío Nacional:</span>
            <span>
              {selectedPack.shippingCost === 0 ? (
                <span className="text-emerald-600 font-bold">GRATIS</span>
              ) : (
                `$${selectedPack.shippingCost.toLocaleString("es-CO")} COP`
              )}
            </span>
          </div>
          <div className="flex justify-between font-display text-base font-black text-slate-900 pt-2 border-t border-slate-200">
            <span>Total neto a pagar:</span>
            <span>${totalAmount.toLocaleString("es-CO")} COP</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          className="w-full py-4 bg-brand-red text-white rounded-lg font-display text-[15px] font-black transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group uppercase tracking-widest hover:bg-[#b00e1f]"
        >
          <span>PEDIR CONTRAENTREGA AHORA</span>
          <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="flex justify-center items-center gap-1.5 text-gray-400 text-[10px]">
          <ShieldCheck size={14} className="text-emerald-600" />
          <span>Tus datos personales y de envío están protegidos con cifrado SSL</span>
        </div>
      </form>
    </div>
  );
}
