"use client";

import React, { useState, useMemo, useRef } from "react";
import {
  ShoppingCart,
  Plus,
  Minus,
  User,
  MapPin,
  X,
  Bike,
  Store,
  ChevronRight,
  Flame,
} from "lucide-react";

/* ============================================================================
   EMPAPADOS — MENÚ DIGITAL
   Datos extraídos y codificados manualmente desde el HTML de Fudo provisto.
   10 categorías / 33 productos. Precios en CLP (enteros, sin decimales).
   ============================================================================ */

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
};

type Category = {
  id: string;
  label: string;
};

const categories: Category[] = [
  { id: "papas-fritas", label: "Papas Fritas" },
  { id: "papas-clasicas", label: "Papas Clásicas" },
  { id: "conos", label: "Conos" },
  { id: "sandwich", label: "Sandwich" },
  { id: "cheese-burger", label: "Cheese Burger" },
  { id: "completos", label: "Completos" },
  { id: "box-cheddar", label: "Box Cheddar" },
  { id: "papas-solas", label: "Papas Solas" },
  { id: "bebidas", label: "Bebidas" },
  { id: "extras", label: "Extras" },
];

const menuData: MenuItem[] = [
  // --- Papas Fritas ---
  {
    id: "pf-1",
    name: "BOX DUO (2 PERSONAS)",
    description: "1/2 kg de papas + 2 proteínas + 2 vegetales + 2 salsas + 1 sazón",
    price: 11990,
    category: "papas-fritas",
  },
  {
    id: "pf-2",
    name: "BOX FAMILY (4 PERSONAS)",
    description: "1 kg de papas + 2 proteínas + 3 vegetales + 3 salsas + 2 sazón",
    price: 17490,
    category: "papas-fritas",
  },
  {
    id: "pf-3",
    name: "BOX FIESTA (6 PERSONAS)",
    description: "1.5 kg de papas + 3 proteínas + 4 vegetales + 4 salsas + 2 sazón",
    price: 20990,
    category: "papas-fritas",
  },
  // --- Papas Clásicas ---
  {
    id: "pc-1",
    name: "CHORRILLANA",
    description: "Chorrillana clásica estilo Empapados",
    price: 18990,
    category: "papas-clasicas",
  },
  {
    id: "pc-2",
    name: "PIT-CHANGA",
    description: "Pit-Changa clásica estilo Empapados",
    price: 19990,
    category: "papas-clasicas",
  },
  // --- Conos ---
  {
    id: "co-1",
    name: "Cono M",
    description: "Papas + 1 proteína + 1 vegetal + 2 salsas + 1 sazón",
    price: 4990,
    category: "conos",
  },
  {
    id: "co-2",
    name: "Cono S",
    description: "Papas + 2 salsas",
    price: 1990,
    category: "conos",
  },
  {
    id: "co-3",
    name: "Cono XL",
    description: "Papas + 1 proteína + 2 vegetales + 2 salsas + 1 sazón",
    price: 8990,
    category: "conos",
  },
  // --- Sandwich ---
  {
    id: "sw-1",
    name: "SANDWICH ITALIANO",
    description: "Palta, tomate, mayo + 1 salsa",
    price: 7490,
    category: "sandwich",
  },
  {
    id: "sw-2",
    name: "SANDWICH ALEMÁN",
    description: "Tomate, chucrut, pepinillo, mayo + 1 salsa",
    price: 7490,
    category: "sandwich",
  },
  {
    id: "sw-3",
    name: "SANDWICH AMERICANO A LO POBRE",
    description: "Cebolla caramelizada, queso, huevo, salsa bbq",
    price: 8490,
    category: "sandwich",
  },
  {
    id: "sw-4",
    name: "SANDWICH CHACARERO",
    description: "Poroto verde, ají verde, tomate, mayo + 1 salsa",
    price: 7490,
    category: "sandwich",
  },
  {
    id: "sw-5",
    name: "SANDWICH EMPAPADO",
    description: "Champiñón, palta, tocino, queso, mayo + 1 salsa",
    price: 8490,
    category: "sandwich",
  },
  {
    id: "sw-6",
    name: "SANDWICH LUCO ESPECIAL",
    description: "Queso, palta + 1 salsa",
    price: 6990,
    category: "sandwich",
  },
  // --- Cheese Burger ---
  {
    id: "cb-1",
    name: "Box Duo Burger",
    description: "2 cheese burger + papas + 2 salsas",
    price: 10990,
    category: "cheese-burger",
  },
  {
    id: "cb-2",
    name: "Box Family Burger",
    description: "4 cheese burger + papas + 4 salsas",
    price: 15990,
    category: "cheese-burger",
  },
  {
    id: "cb-3",
    name: "Box Fiesta Burger",
    description: "6 cheese burger + papas + 6 salsas",
    price: 22990,
    category: "cheese-burger",
  },
  // --- Completos ---
  {
    id: "cm-1",
    name: "Completo Alemán",
    description: "Tomate, chucrut, pepinillo, mayo + 1 salsa",
    price: 2990,
    category: "completos",
  },
  {
    id: "cm-2",
    name: "Completo Americano",
    description: "Cebolla caramelizada, queso, salsa bbq",
    price: 3490,
    category: "completos",
  },
  {
    id: "cm-3",
    name: "Completo Empapado",
    description: "Champiñón, palta, tocino, queso, mayo + 1 salsa",
    price: 3490,
    category: "completos",
  },
  {
    id: "cm-4",
    name: "Completo Italiano",
    description: "Palta, tomate, mayo + 1 salsa",
    price: 2990,
    category: "completos",
  },
  {
    id: "cm-5",
    name: "Completo Luco Especial",
    description: "Queso, palta + 1 salsa",
    price: 2990,
    category: "completos",
  },
  // --- Box Cheddar ---
  {
    id: "bc-1",
    name: "Box Duo Cheddar 2P",
    description: "1/2 kg de papas + salsa cheddar premium + tocino + 1 sazón",
    price: 10990,
    category: "box-cheddar",
  },
  {
    id: "bc-2",
    name: "Box Family Cheddar 4P",
    description: "1 kg de papas + salsa cheddar premium + tocino + 1 sazón",
    price: 14990,
    category: "box-cheddar",
  },
  {
    id: "bc-3",
    name: "Box Fiesta Cheddar 6P",
    description: "1.3 kg de papas + salsa cheddar premium + tocino + 2 sazón",
    price: 17990,
    category: "box-cheddar",
  },
  // --- Papas Solas ---
  {
    id: "ps-1",
    name: "Cono M Solo",
    description: "Solo papas, tamaño mediano",
    price: 3500,
    category: "papas-solas",
  },
  {
    id: "ps-2",
    name: "Cono XL Solo",
    description: "Solo papas, tamaño extra grande",
    price: 6990,
    category: "papas-solas",
  },
  {
    id: "ps-3",
    name: "BOX DUO SOLO",
    description: "Solo papas, formato duo (2 personas)",
    price: 7490,
    category: "papas-solas",
  },
  {
    id: "ps-4",
    name: "BOX FAMILY SOLO",
    description: "Solo papas, formato family (4 personas)",
    price: 11990,
    category: "papas-solas",
  },
  // --- Bebidas ---
  {
    id: "be-1",
    name: "Bebida 1.5L",
    description: "Coca-Cola · Fanta · Sprite",
    price: 2500,
    category: "bebidas",
  },
  {
    id: "be-2",
    name: "Bebida lata",
    description: "Coca-Cola · Fanta · Sprite",
    price: 1500,
    category: "bebidas",
  },
  // --- Extras ---
  {
    id: "ex-1",
    name: "Aros de cebolla",
    description: "3 aros de cebolla",
    price: 1000,
    category: "extras",
  },
  {
    id: "ex-2",
    name: "Nuggets",
    description: "5 nuggets",
    price: 1990,
    category: "extras",
  },
  {
    id: "ex-3",
    name: "Palta Extra",
    description: "Porción de palta",
    price: 1000,
    category: "extras",
  },
  {
    id: "ex-4",
    name: "Tocino",
    description: "Porción de tocino",
    price: 1990,
    category: "extras",
  },
];

type CartLine = {
  item: MenuItem;
  qty: number;
};

const WHATSAPP_NUMBER = "56948140092";

const formatCLP = (value: number) =>
  new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 }).format(value);

export default function EmpapadosMenuPage() {
  const [cart, setCart] = useState<Record<string, CartLine>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderType, setOrderType] = useState<"delivery" | "retiro">("retiro");
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(categories[0].id);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const navRef = useRef<HTMLDivElement | null>(null);

  const cartLines = useMemo(() => Object.values(cart), [cart]);
  const totalItems = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.qty, 0),
    [cartLines]
  );
  const totalPrice = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.qty * l.item.price, 0),
    [cartLines]
  );

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: { item, qty: existing ? existing.qty + 1 : 1 },
      };
    });
    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 450);
  };

  const incrementLine = (id: string) => {
    setCart((prev) => {
      if (!prev[id]) return prev;
      return { ...prev, [id]: { ...prev[id], qty: prev[id].qty + 1 } };
    });
  };

  const decrementLine = (id: string) => {
    setCart((prev) => {
      const line = prev[id];
      if (!line) return prev;
      if (line.qty <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: { ...line, qty: line.qty - 1 } };
    });
  };

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = sectionRefs.current[catId];
    if (el) {
      const navHeight = (navRef.current?.offsetHeight ?? 0) + 64;
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const canSubmit =
    customerName.trim().length > 0 &&
    (orderType === "retiro" || address.trim().length > 0) &&
    totalItems > 0;

  const buildWhatsAppLink = () => {
    const lines: string[] = [];
    lines.push("¡Hola Empapados! 🍔 Quiero hacer un pedido:");
    lines.push(`👤 Nombre: ${customerName.trim()}`);
    lines.push(
      `📍 Modalidad: ${orderType === "delivery" ? "Delivery" : "Retiro en Local"}`
    );
    if (orderType === "delivery") {
      lines.push(`🏠 Dirección: ${address.trim()}`);
    }
    lines.push("--- PEDIDO ---");
    cartLines.forEach((line) => {
      const subtotal = line.qty * line.item.price;
      lines.push(`${line.qty}x ${line.item.name} - $${formatCLP(subtotal)}`);
    });
    lines.push("---");
    lines.push(`💰 TOTAL: $${formatCLP(totalPrice)}`);

    const message = lines.join("\n");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handleSendOrder = () => {
    if (!canSubmit) return;
    const url = buildWhatsAppLink();
    window.open(url, "_blank");
  };

  const itemsByCategory = useMemo(() => {
    const map: Record<string, MenuItem[]> = {};
    categories.forEach((c) => (map[c.id] = []));
    menuData.forEach((item) => {
      if (!map[item.category]) map[item.category] = [];
      map[item.category].push(item);
    });
    return map;
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans pb-28">
      {/* ============================ NAVBAR ============================ */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5">
        <div className="relative flex items-center justify-center h-16 px-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2"
          >
            <span className="font-black text-xl tracking-tight uppercase italic">
              <span className="text-white">EM</span>
              <span className="text-[#FFEA00]">PAPA</span>
              <span className="text-[#FF00C8]">DOS</span>
            </span>
          </button>
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Ver carrito"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/5 active:bg-white/10 transition-colors"
          >
            <ShoppingCart size={22} strokeWidth={2.25} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#FF00C8] text-[11px] font-bold flex items-center justify-center shadow-[0_0_10px_rgba(255,0,200,0.7)]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden px-6 pt-12 pb-10">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(255,0,200,0.25), transparent 45%), radial-gradient(circle at 85% 0%, rgba(255,234,0,0.15), transparent 40%)",
          }}
        />
        <div className="relative z-10 max-w-md mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#FFEA00] bg-[#FFEA00]/10 border border-[#FFEA00]/30 rounded-full px-3 py-1 mb-5">
            <Flame size={12} className="fill-[#FFEA00]" /> Coronel · Bío Bío
          </span>
          <h1 className="font-black text-[2.1rem] leading-[1.05] uppercase italic tracking-tight">
            El verdadero{" "}
            <span className="text-[#FF00C8] drop-shadow-[0_0_18px_rgba(255,0,200,0.55)]">
              sabor
            </span>{" "}
            que te{" "}
            <span className="text-[#FFEA00] drop-shadow-[0_0_18px_rgba(255,234,0,0.45)]">
              empapa.
            </span>
          </h1>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Papas cargadas, sandwiches gigantes y burgers con la salsa que
            todos quieren copiar. Pide acá y te lo mandamos directo por
            WhatsApp.
          </p>
        </div>
      </section>

      {/* ===================== CATEGORY NAVIGATION ===================== */}
      <div
        ref={navRef}
        className="sticky top-16 z-30 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5 py-3"
      >
        <div className="flex gap-2 overflow-x-auto px-4 scrollbar-hide [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-[13px] font-bold uppercase tracking-wide transition-all duration-200 border ${
                  isActive
                    ? "bg-[#FF00C8] text-white border-[#FF00C8] shadow-[0_0_14px_rgba(255,0,200,0.5)]"
                    : "bg-white/5 text-gray-300 border-white/10"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================ MENU GRID ============================ */}
      <main className="px-4 mt-6 max-w-2xl mx-auto">
        {categories.map((cat) => (
          <section
            key={cat.id}
            ref={(el) => {
              sectionRefs.current[cat.id] = el;
            }}
            className="mb-10 scroll-mt-32"
          >
            <div className="flex items-center gap-3 mb-4">
              <h2 className="font-black text-lg uppercase italic tracking-wide">
                {cat.label}
              </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#FF00C8]/40 to-transparent" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {itemsByCategory[cat.id]?.map((item) => {
                const justAdded = justAddedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="relative bg-[#161616] border border-white/5 rounded-2xl overflow-hidden flex flex-col hover:border-[#FF00C8]/30 transition-colors"
                  >
                    <div className="relative w-full aspect-[16/10] bg-[#1F1F1F] overflow-hidden">
                      <img
                        src="/images/placeholder.svg"
                        alt={item.name}
                        className="w-full h-full object-cover opacity-90"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-transparent" />
                    </div>

                    <div className="flex flex-col flex-1 p-4">
                      <h3 className="font-extrabold text-[15px] text-white leading-snug uppercase">
                        {item.name}
                      </h3>
                      {item.description && (
                        <p className="text-xs text-gray-400 mt-1.5 leading-relaxed flex-1">
                          {item.description}
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-4">
                        <span className="font-black text-[#FFEA00] text-base">
                          ${formatCLP(item.price)}
                        </span>
                        <button
                          onClick={() => addToCart(item)}
                          className={`flex items-center gap-1 px-3 py-2 rounded-full bg-[#FF00C8] text-white text-xs font-bold uppercase tracking-wide active:scale-95 transition-all duration-150 ${
                            justAdded
                              ? "shadow-[0_0_16px_rgba(255,0,200,0.85)] scale-105"
                              : "shadow-[0_0_10px_rgba(255,0,200,0.35)]"
                          }`}
                        >
                          <Plus size={14} strokeWidth={3} />
                          Añadir
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <footer className="text-center text-[11px] text-gray-500 pt-4 pb-2 leading-relaxed">
          Empapados · Oscar Lizama 2029, Coronel
          <br />
          Pedidos coordinados por WhatsApp
        </footer>
      </main>

      {/* =================== FLOATING "VER CARRITO" BUTTON =================== */}
      {totalItems > 0 && !isCartOpen && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-5 left-4 right-4 z-40 max-w-2xl mx-auto bg-[#FF00C8] rounded-2xl px-5 py-4 flex items-center justify-between shadow-[0_4px_30px_rgba(255,0,200,0.55)] active:scale-[0.98] transition-transform"
        >
          <span className="flex items-center gap-2 font-bold text-sm">
            <span className="bg-white text-[#FF00C8] rounded-full w-6 h-6 flex items-center justify-center text-xs font-black">
              {totalItems}
            </span>
            Ver Carrito
          </span>
          <span className="font-black text-base">${formatCLP(totalPrice)}</span>
        </button>
      )}

      {/* ============================ CART DRAWER ============================ */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          />

          {/* drawer */}
          <div className="relative z-10 w-full max-w-2xl bg-[#121212] rounded-t-3xl border-t border-white/10 max-h-[92vh] flex flex-col animate-[slideUp_0.25s_ease-out]">
            <style>{`
              @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
            `}</style>

            <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-white/5">
              <h2 className="font-black text-lg uppercase italic">Tu Pedido</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full bg-white/5"
                aria-label="Cerrar carrito"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 px-5 py-4 space-y-5">
              {/* --- Cart lines --- */}
              {cartLines.length === 0 ? (
                <p className="text-center text-gray-500 text-sm py-10">
                  Tu carrito está vacío. ¡Agrega algo rico! 🍟
                </p>
              ) : (
                <div className="space-y-3">
                  {cartLines.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 bg-[#1A1A1A] rounded-xl p-3"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm uppercase truncate">
                          {item.name}
                        </p>
                        <p className="text-[#FFEA00] text-xs font-bold mt-0.5">
                          ${formatCLP(item.price * qty)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 bg-[#0A0A0A] rounded-full px-2 py-1.5 border border-white/10">
                        <button
                          onClick={() => decrementLine(item.id)}
                          className="text-[#FF00C8] active:scale-90 transition-transform"
                          aria-label={`Quitar ${item.name}`}
                        >
                          <Minus size={16} strokeWidth={3} />
                        </button>
                        <span className="font-bold text-sm w-4 text-center">
                          {qty}
                        </span>
                        <button
                          onClick={() => incrementLine(item.id)}
                          className="text-[#FF00C8] active:scale-90 transition-transform"
                          aria-label={`Agregar ${item.name}`}
                        >
                          <Plus size={16} strokeWidth={3} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {cartLines.length > 0 && (
                <>
                  {/* --- Order type --- */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-2">
                      Modalidad
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setOrderType("retiro")}
                        className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-bold transition-colors ${
                          orderType === "retiro"
                            ? "bg-[#FF00C8]/15 border-[#FF00C8] text-white"
                            : "bg-[#1A1A1A] border-white/10 text-gray-400"
                        }`}
                      >
                        <Store size={16} />
                        Retiro en Local
                      </button>
                      <button
                        onClick={() => setOrderType("delivery")}
                        className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-bold transition-colors ${
                          orderType === "delivery"
                            ? "bg-[#FF00C8]/15 border-[#FF00C8] text-white"
                            : "bg-[#1A1A1A] border-white/10 text-gray-400"
                        }`}
                      >
                        <Bike size={16} />
                        Delivery
                      </button>
                    </div>
                  </div>

                  {/* --- Customer info --- */}
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-1.5 flex items-center gap-1.5">
                        <User size={13} /> Tu Nombre
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ej: Sebastián"
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#FF00C8] transition-colors"
                      />
                    </div>

                    {orderType === "delivery" && (
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-1.5 flex items-center gap-1.5">
                          <MapPin size={13} /> Dirección de envío
                        </label>
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Calle, número, depto/casa, referencia"
                          className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#FF00C8] transition-colors"
                        />
                      </div>
                    )}
                  </div>

                  {/* --- Total --- */}
                  <div className="flex items-center justify-between bg-[#1A1A1A] rounded-xl px-4 py-3.5">
                    <span className="font-bold text-sm text-gray-300">
                      Total a pagar
                    </span>
                    <span className="font-black text-xl text-[#FFEA00]">
                      ${formatCLP(totalPrice)}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* --- Footer / CTA --- */}
            {cartLines.length > 0 && (
              <div className="px-5 py-4 border-t border-white/5 bg-[#121212]">
                <button
                  onClick={handleSendOrder}
                  disabled={!canSubmit}
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-black uppercase tracking-wide text-sm transition-all ${
                    canSubmit
                      ? "bg-[#FF00C8] text-white shadow-[0_0_30px_rgba(255,0,200,0.7)] active:scale-[0.98]"
                      : "bg-white/10 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Enviar Pedido por WhatsApp
                  <ChevronRight size={18} strokeWidth={3} />
                </button>
                {!canSubmit && (
                  <p className="text-center text-[11px] text-gray-500 mt-2">
                    {customerName.trim().length === 0
                      ? "Ingresa tu nombre para continuar"
                      : "Ingresa tu dirección para continuar"}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
