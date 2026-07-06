"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import FooterShop from "./FooterShop";
import HeaderShop from "./HeaderShop";
import "./CyberShop.css";
import ProductCard, { type ProductCardProps } from "./ProductCard";

type ShopProduct = ProductCardProps & {
  category: string;
  kind: "stroller" | "orb" | "crib" | "bag" | "bottle" | "mat";
};

const shopProducts: ShopProduct[] = [
  {
    id: "cry-sync-v2",
    name: "Cry-Sync V2",
    price: "$149",
    badge: "NUEVO INGRESO",
    category: "Monitoreo",
    kind: "orb",
    imageUrl: buildProductImage("Cry-Sync V2", "#a900a9", "#00f8f8", "orb"),
  },
  {
    id: "aero-glide-stroller",
    name: "Aero Glide Stroller",
    price: "$299",
    badge: "PREMIUM",
    category: "Transporte",
    kind: "stroller",
    imageUrl: buildProductImage("Aero Glide Stroller", "#0b1c30", "#00f8f8", "stroller"),
  },
  {
    id: "zen-sync-bassinet",
    name: "Zen Sync Bassinet",
    price: "$259",
    badge: "BESTSELLER",
    category: "Sueño",
    kind: "crib",
    imageUrl: buildProductImage("Zen Sync Bassinet", "#0b1c30", "#a900a9", "crib"),
  },
  {
    id: "nexus-cargo-bag",
    name: "Nexus Cargo Bag",
    price: "$89",
    badge: "UTILIDAD",
    category: "Accesorios",
    kind: "bag",
    imageUrl: buildProductImage("Nexus Cargo Bag", "#00f8f8", "#0b1c30", "bag"),
  },
  {
    id: "thermal-logic-warmer",
    name: "Thermal Logic Warmer",
    price: "$65",
    badge: "PRECISIÓN",
    category: "Alimentación",
    kind: "bottle",
    imageUrl: buildProductImage("Thermal Logic Warmer", "#00f8f8", "#a900a9", "bottle"),
  },
  {
    id: "geo-shield-mat",
    name: "Geo Shield Mat",
    price: "$120",
    badge: "NUEVA LÍNEA",
    category: "Descanso",
    kind: "mat",
    imageUrl: buildProductImage("Geo Shield Mat", "#0b1c30", "#00f8f8", "mat"),
  },
];

const filterGroups = [
  {
    title: "CATEGORÍA",
    items: ["Transporte", "Sueño", "Alimentación", "Accesorios", "Monitoreo"],
  },
  {
    title: "EDAD (MESES)",
    items: ["0 - 6", "6 - 12", "12 - 24", "24+"],
  },
];

function buildProductImage(
  label: string,
  primaryColor: string,
  secondaryColor: string,
  kind: ShopProduct["kind"]
) {
  const shapes = {
    stroller: `
      <path d="M220 170c40-36 96-44 154-28 42 12 83 49 108 94" fill="none" stroke="${primaryColor}" stroke-width="18" stroke-linecap="round"/>
      <path d="M218 172l-38 198" fill="none" stroke="${primaryColor}" stroke-width="18" stroke-linecap="round"/>
      <path d="M342 244c32-40 72-58 120-54" fill="none" stroke="${secondaryColor}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="232" cy="386" r="42" fill="none" stroke="${primaryColor}" stroke-width="18"/>
      <circle cx="412" cy="386" r="42" fill="none" stroke="${primaryColor}" stroke-width="18"/>
    `,
    orb: `
      <circle cx="322" cy="248" r="108" fill="url(#orbGlow)" opacity="0.95"/>
      <circle cx="322" cy="248" r="56" fill="none" stroke="${secondaryColor}" stroke-width="12"/>
      <path d="M240 320c46 26 154 26 204 0" fill="none" stroke="${primaryColor}" stroke-width="10" stroke-linecap="round"/>
    `,
    crib: `
      <rect x="158" y="152" width="308" height="224" rx="26" fill="none" stroke="${primaryColor}" stroke-width="16"/>
      <rect x="182" y="178" width="260" height="126" rx="18" fill="${secondaryColor}" opacity="0.18"/>
      <path d="M182 320h260" stroke="${secondaryColor}" stroke-width="12" stroke-linecap="round"/>
      <path d="M186 152v224M438 152v224" stroke="${primaryColor}" stroke-width="10" opacity="0.45"/>
    `,
    bag: `
      <path d="M196 184h252l24 188H172l24-188Z" fill="none" stroke="${primaryColor}" stroke-width="16" stroke-linejoin="round"/>
      <path d="M258 184c0-34 20-62 64-62s64 28 64 62" fill="none" stroke="${secondaryColor}" stroke-width="14" stroke-linecap="round"/>
      <rect x="210" y="252" width="224" height="86" rx="18" fill="${secondaryColor}" opacity="0.15"/>
    `,
    bottle: `
      <rect x="250" y="106" width="144" height="292" rx="54" fill="none" stroke="${primaryColor}" stroke-width="16"/>
      <rect x="272" y="154" width="100" height="172" rx="42" fill="${secondaryColor}" opacity="0.18"/>
      <path d="M272 338h100" stroke="${secondaryColor}" stroke-width="12" stroke-linecap="round"/>
      <path d="M298 96h48" stroke="${primaryColor}" stroke-width="14" stroke-linecap="round"/>
    `,
    mat: `
      <rect x="148" y="190" width="352" height="168" rx="28" fill="none" stroke="${primaryColor}" stroke-width="16"/>
      <path d="M176 226h296M176 266h296M176 306h296" stroke="${secondaryColor}" stroke-width="10" stroke-linecap="round" opacity="0.6"/>
      <path d="M220 190c20 26 36 56 42 84 8 32 4 62-12 84" fill="none" stroke="${secondaryColor}" stroke-width="10" stroke-linecap="round"/>
    `,
  };

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="720" height="540" viewBox="0 0 720 540">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8f9ff"/>
          <stop offset="55%" stop-color="#eef8fb"/>
          <stop offset="100%" stop-color="#e6ebff"/>
        </linearGradient>
        <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${secondaryColor}" stop-opacity="0.75"/>
          <stop offset="100%" stop-color="${primaryColor}" stop-opacity="0.05"/>
        </radialGradient>
      </defs>
      <rect width="720" height="540" fill="url(#bg)"/>
      <circle cx="120" cy="120" r="74" fill="${secondaryColor}" fill-opacity="0.15"/>
      <circle cx="604" cy="124" r="92" fill="${primaryColor}" fill-opacity="0.10"/>
      <circle cx="570" cy="408" r="120" fill="${secondaryColor}" fill-opacity="0.08"/>
      ${shapes[kind]}
      <text x="42" y="84" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="${primaryColor}">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="M4 6h16M7 12h10M10 18h4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function ShopComponents() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();

    if (!normalizedTerm) {
      return shopProducts;
    }

    return shopProducts.filter((product) =>
      [product.name, product.badge, product.category]
        .join(" ")
        .toLowerCase()
        .includes(normalizedTerm)
    );
  }, [searchTerm]);

  return (
    <section id="shop" className="cyber-shop-shell cyber-grid min-h-screen">
      <HeaderShop searchTerm={searchTerm} onSearchTermChange={setSearchTerm} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#a900a9]">
            Catálogo Cyber-Premium
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-[#0b1c30] sm:text-5xl">
            Equipamiento Cyber-Premium
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Precisión diseñada para las necesidades reales de la crianza moderna, con materiales inteligentes y una estética de alto contraste.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="space-y-5">
            <div className="cyber-glass ghost-outline-cyan rounded-xl border p-5">
              <div className="flex items-center gap-2 text-xs font-black tracking-[0.18em] text-[#0b1c30]">
                <FilterIcon />
                <span>FILTROS</span>
              </div>

              {filterGroups.map((group) => (
                <div key={group.title} className="mt-6">
                  <h2 className="text-[0.68rem] font-black tracking-[0.2em] text-slate-500">
                    {group.title}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                        <span className="grid h-4 w-4 place-items-center rounded border border-slate-300 bg-white text-[10px] text-[#a900a9]">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <article className="cyber-glass ghost-outline-fuchsia overflow-hidden rounded-xl border">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={shopProducts[0].imageUrl}
                  alt={shopProducts[0].name}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 260px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1c30]/80 via-[#0b1c30]/30 to-transparent p-4">
                  <p className="text-[0.68rem] font-black tracking-[0.18em] text-[#00f8f8]">
                    {shopProducts[0].badge}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{shopProducts[0].name}</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs leading-6 text-slate-500">
                  Recomendación destacada para monitoreo inteligente y sincronía continua.
                </p>
              </div>
            </article>
          </aside>

          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                Mostrando {filteredProducts.length} producto{filteredProducts.length === 1 ? "" : "s"}
              </p>
              <a
                href="#"
                className="cyber-transition text-xs font-black tracking-[0.18em] text-[#008f9a] hover:text-[#a900a9]"
              >
                VER TODO →
              </a>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            ) : (
              <div className="cyber-glass ghost-outline-cyan rounded-xl border px-6 py-16 text-center">
                <p className="text-lg font-semibold text-[#0b1c30]">
                  No encontramos productos con ese filtro.
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Prueba con otro término de búsqueda para ver más opciones.
                </p>
              </div>
            )}

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                className="cyber-transition rounded-full border border-[#00f8f8]/40 bg-white px-8 py-3 text-xs font-black tracking-[0.16em] text-[#0b1c30] hover:border-[#a900a9]/35 hover:text-[#a900a9]"
              >
                CARGAR MÁS EQUIPAMIENTO
              </button>
            </div>
          </div>
        </div>
      </div>

      <FooterShop />
    </section>
  );
}
