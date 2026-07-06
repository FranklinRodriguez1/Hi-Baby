type HeaderShopProps = {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
};

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M6.5 7.5h13l-1.35 7.2a2 2 0 0 1-1.96 1.63H9.08a2 2 0 0 1-1.96-1.63L5.75 4.9H3.8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M9.2 20.1h.01M16.6 20.1h.01"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M12 12.2a4.1 4.1 0 1 0 0-8.2 4.1 4.1 0 0 0 0 8.2ZM4.9 20.2a7.1 7.1 0 0 1 14.2 0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13ZM15.8 15.8 20 20"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

const navItems = ["INICIO", "TIENDA", "COLECCIONES", "NOSOTROS", "CONTACTO"];

export default function HeaderShop({ searchTerm, onSearchTermChange }: HeaderShopProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-950/5 bg-[#f8f9ff]/90 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-7xl flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#shop"
            className="text-lg font-black tracking-[-0.08em] text-[#a900a9] sm:text-xl"
          >
            HI BABY
          </a>

          <div className="flex items-center gap-2 text-[#0b1c30] xl:hidden">
            <button
              type="button"
              aria-label="Abrir carrito"
              className="cyber-transition grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/70 hover:border-[#a900a9]/30 hover:text-[#a900a9]"
            >
              <CartIcon />
            </button>
            <button
              type="button"
              aria-label="Abrir perfil"
              className="cyber-transition grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/70 hover:border-[#a900a9]/30 hover:text-[#a900a9]"
            >
              <UserIcon />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 xl:flex-1 xl:flex-row xl:items-center xl:justify-end">
          <div className="flex flex-wrap items-center gap-5 text-[0.7rem] font-semibold tracking-[0.18em] text-slate-700">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className={`cyber-transition relative py-1 hover:text-[#a900a9] ${
                  item === "TIENDA" ? "text-[#a900a9]" : ""
                }`}
              >
                {item}
                {item === "TIENDA" ? (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#a900a9]" />
                ) : null}
              </a>
            ))}
          </div>

          <div className="flex flex-1 items-center justify-end gap-3">
            <label className="sr-only" htmlFor="shop-search">
              Buscar equipamiento
            </label>
            <div className="cyber-glass cyber-transition flex min-h-11 w-full max-w-sm items-center gap-2 rounded-full border border-slate-200 px-4 text-slate-500 hover:border-[#00f8f8]/30">
              <SearchIcon />
              <input
                id="shop-search"
                type="search"
                value={searchTerm}
                onChange={(event) => onSearchTermChange(event.target.value)}
                placeholder="Buscar equipamiento..."
                className="cyber-search w-full bg-transparent text-sm text-[#0b1c30] outline-none"
              />
            </div>

            <div className="hidden items-center gap-2 text-[#0b1c30] xl:flex">
              <button
                type="button"
                aria-label="Abrir carrito"
                className="cyber-transition grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/70 hover:border-[#a900a9]/30 hover:text-[#a900a9]"
              >
                <CartIcon />
              </button>
              <button
                type="button"
                aria-label="Abrir perfil"
                className="cyber-transition grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/70 hover:border-[#a900a9]/30 hover:text-[#a900a9]"
              >
                <UserIcon />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
