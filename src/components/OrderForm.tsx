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

    // Capture the selected sizes for the items in the current package
    const finalSizesLabel = itemSizes.slice(0, selectedPack.itemsCount).join(" + ");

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

        {/* Step 2: Elegir las Tallas */}
        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
            2. Elige tus tallas ideal
          </label>
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed font-bold">
              Selecciona la talla de cada body que compone tu paquete:
            </p>

            {Array.from({ length: selectedPack.itemsCount }).map((_, i) => {
              return (
                <div key={i} className="space-y-2 bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-[11px] font-black text-brand-blue uppercase block tracking-wider">
                    Talla para el Body #{i + 1}:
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
                          className={`px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer transition-all ${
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
            4. Método de Pago Garantizado
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Opción 1: CONTRAENTREGA */}
            <div
              onClick={() => setPaymentMethod("cod")}
              className={`p-4 rounded-xl border-2 cursor-pointer flex items-center gap-3 transition-all ${
                paymentMethod === "cod"
                  ? "border-brand-blue bg-brand-yellow/5"
                  : "border-slate-100 hover:border-slate-250"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "cod"
                    ? "border-brand-blue bg-brand-blue text-brand-yellow"
                    : "border-gray-300"
                }`}
              >
                {paymentMethod === "cod" && <Check size={12} className="stroke-[3]" />}
              </div>
              <div>
                <span className="font-display font-black text-xs uppercase block text-slate-800">
                  Pago Contra Entrega (Efectivo)
                </span>
                <span className="text-[10px] text-slate-500 leading-tight">
                  Pagas en efectivo al repartidor de la transportadora.
                </span>
              </div>
            </div>

            {/* Opción 2: NEQUI */}
            <div
              onClick={() => setPaymentMethod("nequi")}
              className={`p-4 rounded-xl border-2 cursor-pointer flex items-center gap-3 transition-all ${
                paymentMethod === "nequi"
                  ? "border-brand-blue bg-brand-yellow/5"
                  : "border-slate-100 hover:border-slate-250"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "nequi"
                    ? "border-brand-blue bg-brand-blue text-brand-yellow"
                    : "border-gray-300"
                }`}
              >
                {paymentMethod === "nequi" && <Check size={12} className="stroke-[3]" />}
              </div>
              <div>
                <span className="font-display font-bold text-xs uppercase block text-slate-800">
                  Transferencia Nequi
                </span>
                <span className="text-[10px] text-slate-500 leading-tight">
                  Transfiere a nuestra línea empresarial contra entrega.
                </span>
              </div>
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
