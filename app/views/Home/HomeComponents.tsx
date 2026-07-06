import "./Home.css";

const navItems = ["INICIO", "TIENDA", "COLECCIONES", "NOSOTROS", "CONTACTO"];

const features = [
  {
    icon: "⌘",
    title: "Seguridad extrema",
    description:
      "Materiales de grado militar y pruebas ergonómicas garantizan que los pequeños exploradores estén protegidos desde el primer día.",
  },
  {
    icon: "✦",
    title: "Estética ciberpunk",
    description:
      "Diseños de alto contraste que rompen con lo tradicional y aportan una sofisticación futurista al cuidado infantil.",
  },
  {
    icon: "◎",
    title: "Precisión ecológica",
    description:
      "La sostenibilidad está integrada en cada fibra, bisagra, módulo inteligente y textil suave del sistema.",
  },
];

const footerColumns = [
  {
    title: "Sistemas",
    links: ["Carritos", "Nodos de dormitorio", "Textiles", "Prendas"],
  },
  {
    title: "Soporte",
    links: ["Política de privacidad", "Términos del servicio", "Información de envío", "Soporte por WhatsApp"],
  },
];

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

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

/* Header section: renders the top navigation and quick action buttons. */
function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-950/5 bg-[#f8f9ff]/82 px-5 py-5 backdrop-blur-xl sm:px-8 sm:py-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <a href="#" className="text-base font-black tracking-[-0.08em] text-[#a900a9] sm:text-lg">
          HI BABY
        </a>

        <div className="hidden items-center gap-8 text-[0.72rem] font-bold tracking-[0.22em] text-slate-700 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={item === "INICIO" ? "#home" : "#"}
              className={`cyber-transition relative hover:text-[#a900a9] ${
                item === "INICIO" ? "text-[#a900a9]" : ""
              }`}
            >
              {item}
              {item === "INICIO" ? (
                <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#a900a9]" />
              ) : null}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[#a900a9]">
          <button
            type="button"
            aria-label="Abrir carrito"
            className="cyber-transition grid h-10 w-10 place-items-center rounded-full hover:bg-[#a900a9]/10 sm:h-11 sm:w-11"
          >
            <CartIcon />
          </button>
          <button
            type="button"
            aria-label="Abrir perfil"
            className="cyber-transition grid h-10 w-10 place-items-center rounded-full hover:bg-[#a900a9]/10 sm:h-11 sm:w-11"
          >
            <UserIcon />
          </button>
        </div>
      </nav>
    </header>
  );
}

/* Hero section: introduces the brand and the main call to action. */
function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-24 text-center sm:px-8 sm:py-32">
      <div className="digital-panel left-[7%] top-28 hidden lg:block" />
      <div className="digital-orb right-[9%] top-36 hidden lg:block" />
      <div className="digital-orb bottom-16 left-[12%] h-12 w-12 opacity-70" />

      <div className="mx-auto max-w-4xl">
        <span className="ghost-outline-cyan cyber-glass inline-flex rounded-full px-4 py-1.5 text-[0.62rem] font-extrabold tracking-[0.24em] text-[#00dddd]">
          EQUIPO DE PRÓXIMA GENERACIÓN
        </span>
        <h1 className="hero-title-glow mt-5 text-4xl font-black leading-[0.92] tracking-[-0.08em] text-[#0b1c30] sm:text-6xl lg:text-7xl">
          Diseñando el
          <span className="fuchsia-gradient-text block">futuro de la crianza.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
          Descubre una colección cuidada de essentials para bebé con un enfoque premium, seguro y con una estética audaz para familias modernas.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#featured"
            className="cyber-transition rounded-sm bg-[#a900a9] px-10 py-3 text-xs font-extrabold tracking-[-0.02em] text-white shadow-[0_14px_30px_rgba(169,0,169,0.25)] hover:-translate-y-0.5 hover:bg-[#930093]"
          >
            Entrar a la tienda
          </a>
          <a
            href="#collections"
            className="ghost-outline-cyan cyber-transition rounded-sm px-10 py-3 text-xs font-extrabold tracking-[-0.02em] text-[#008f9a] hover:-translate-y-0.5 hover:bg-[#00f8f8]/10"
          >
            Ver colecciones
          </a>
        </div>
      </div>
    </section>
  );
}

/* Features section: highlights the brand values and product promises. */
function Features() {
  return (
    <section className="border-y border-slate-950/[0.04] bg-white/62 px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {features.map((feature, index) => (
          <article
            key={feature.title}
            className={`cyber-transition cyber-glass rounded-xl p-8 ${
              index === 1 ? "ghost-outline-fuchsia" : "ghost-outline-cyan"
            } hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(11,28,48,0.08)]`}
          >
            <div className="mb-7 grid h-10 w-10 place-items-center rounded-md bg-[#00dddd]/10 text-base font-black text-[#00a7a7]">
              {feature.icon}
            </div>
            <h3 className="text-lg font-extrabold tracking-[-0.04em] text-[#0b1c30]">
              {feature.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function StrollerVisual() {
  return (
    <div className="stroller-abstract mx-auto">
      <span className="wheel wheel-left" />
      <span className="wheel wheel-right" />
    </div>
  );
}

/* Featured products section: showcases the main items and merchandising cards. */
function FeaturedNodes() {
  return (
    <section id="featured" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-[-0.07em] text-[#0b1c30]">
              Nodos destacados
            </h2>
            <p className="mt-2 text-xs text-slate-500">
              Accede a nuestro ecosistema de productos de próxima generación.
            </p>
          </div>
          <a
            href="#collections"
            className="cyber-transition hidden text-[0.68rem] font-black tracking-[0.18em] text-[#008f9a] hover:text-[#a900a9] sm:inline-flex"
          >
            EXPLORAR TODO <ArrowIcon />
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="cyber-glass ghost-outline-fuchsia product-card-visual relative min-h-[34rem] overflow-hidden rounded-xl p-7">
            <div className="absolute left-7 top-7 rounded-full bg-[#00dddd]/15 px-3 py-1 text-[0.62rem] font-black tracking-[0.2em] text-[#008f9a]">
              GEN-01
            </div>
            <div className="absolute right-8 top-20 text-[0.62rem] font-black tracking-[0.22em] text-[#a900a9]">
              VISION X
            </div>
            <div className="flex h-full min-h-[28rem] items-center">
              <StrollerVisual />
            </div>
            <div className="absolute bottom-7 left-7 right-7">
              <p className="mb-2 inline-flex rounded-full bg-[#00dddd] px-3 py-1 text-[0.58rem] font-black tracking-[0.18em] text-[#0b1c30]">
                DROP LIMITADO
              </p>
              <h3 className="text-3xl font-black tracking-[-0.08em] text-white drop-shadow-[0_2px_12px_rgba(2,6,23,0.55)]">
                Chasis de carrito X-01
              </h3>
              <button
                type="button"
                className="cyber-transition mt-5 rounded-sm border border-white/55 px-5 py-2 text-[0.68rem] font-bold text-white backdrop-blur hover:bg-white hover:text-[#0b1c30]"
              >
                Ver detalles
              </button>
            </div>
          </article>

          <div className="grid gap-5">
            <article className="cyber-glass ghost-outline-cyan product-card-visual relative flex min-h-[16rem] items-center overflow-hidden rounded-xl p-7">
              <div className="absolute inset-0 bg-[#020617]/42" />
              <div className="relative z-10 max-w-xs">
                <p className="mb-3 text-[0.6rem] font-black tracking-[0.22em] text-[#00dddd]">
                  SISTEMA DE ALIMENTACIÓN
                </p>
                <h3 className="text-2xl font-black tracking-[-0.07em] text-white">
                  Nutrición inteligente
                </h3>
                <p className="mt-3 text-xs leading-6 text-slate-200/80">
                  Botellas con control térmico para una comodidad constante.
                </p>
              </div>
              <div className="absolute bottom-0 right-6 flex items-end gap-3 opacity-95">
                <span className="bottle-node scale-90" />
                <span className="bottle-node" />
                <span className="bottle-node scale-75" />
              </div>
            </article>

            <div className="grid gap-5 sm:grid-cols-2">
              <article className="cyber-glass ghost-outline-fuchsia product-card-visual relative min-h-[16rem] overflow-hidden rounded-xl p-6">
                <div className="absolute inset-x-8 top-8 h-28 rounded-[2rem] border border-[#a900a9]/30 bg-[#0b1c30]/15 shadow-[0_0_32px_rgba(169,0,169,0.16)]" />
                <div className="absolute left-1/2 top-12 h-32 w-28 -translate-x-1/2 rounded-t-[2rem] border border-[#0b1c30]/55 bg-white/34" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-xl font-black tracking-[-0.07em] text-white drop-shadow-[0_2px_10px_rgba(2,6,23,0.55)]">
                    Ropa V2
                  </h3>
                </div>
              </article>

              <article className="cyber-glass ghost-outline-cyan product-card-visual relative min-h-[16rem] overflow-hidden rounded-xl p-6">
                <div className="absolute inset-0 bg-[#020617]/28" />
                <div className="absolute left-8 right-8 top-16 h-20 rounded-[2rem] border border-[#00dddd]/30 bg-[#0b1c30]/50 shadow-[0_0_38px_rgba(0,248,248,0.18)]" />
                <div className="absolute left-10 right-10 top-24 h-10 rounded-full bg-[#00dddd]/12 blur-md" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-xl font-black tracking-[-0.07em] text-white">
                    Cunas inteligentes
                  </h3>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Call to action section: invites the user into the shopping experience. */
function Cta() {
  return (
    <section className="bg-[#0b1c30] px-5 py-20 text-center sm:px-8">
      <p className="mx-auto mb-4 max-w-xl text-xs leading-6 text-slate-300/70">
        Únete a la lista de espera y activa el acceso prioritario a nuestro lanzamiento premium.
      </p>
      <h2 className="text-4xl font-black tracking-[-0.08em] text-white sm:text-5xl">
        ¿Listo para mejorar?
      </h2>
      <button
        type="button"
        className="outer-glow-cyan cyber-transition mt-9 rounded-sm bg-[#00f8f8] px-12 py-4 text-[0.68rem] font-black tracking-[0.12em] text-[#020617] hover:-translate-y-1 hover:bg-white"
      >
        INICIAR SESIÓN DE COMPRA
      </button>
    </section>
  );
}

/* Footer section: contains brand information and supporting links. */
function Footer() {
  return (
    <footer className="bg-[#020617] px-5 py-14 text-slate-300 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 pt-12 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <h2 className="text-sm font-black tracking-[-0.08em] text-[#00dddd]">HI BABY</h2>
          <p className="mt-5 max-w-xs text-xs leading-6 text-slate-400">
            Liderando la evolución de la tecnología para bebés con diseño inteligente y minimalismo clínico.
          </p>
          <div className="mt-6 flex gap-3 text-[#a900a9]">
            {["◎", "↗", "✦"].map((item) => (
              <a
                key={item}
                href="#"
                className="cyber-transition grid h-8 w-8 place-items-center rounded-full border border-white/10 hover:border-[#a900a9]/60 hover:text-[#00dddd]"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title}>
            <h3 className="text-xs font-black text-white">{column.title}</h3>
            <ul className="mt-5 space-y-3 text-xs text-slate-400">
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#" className="cyber-transition hover:text-[#00dddd]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-xs font-black text-white">Boletín</h3>
          <p className="mt-5 text-xs leading-6 text-slate-400">
            Recibe las últimas actualizaciones de firmware y nuevos lanzamientos.
          </p>
          <form className="mt-6 flex items-center border-b border-slate-500/50 pb-3">
            <input
              type="email"
              placeholder="correo@dominio.com"
              className="newsletter-input w-full bg-transparent text-xs text-white outline-none"
            />
            <button
              type="submit"
              aria-label="Enviar correo del boletín"
              className="cyber-transition text-[#00dddd] hover:translate-x-1 hover:text-white"
            >
              <ArrowIcon />
            </button>
          </form>
        </div>
      </div>

      <p className="mt-12 text-center text-[0.62rem] tracking-[0.18em] text-slate-500">
        © 2026 HI BABY. DISEÑADO PARA LA PRÓXIMA GENERACIÓN.
      </p>
    </footer>
  );
}

export default function HomeComponents() {
  return (
    <main id="home" className="cyber-landing cyber-grid min-h-screen w-full overflow-hidden text-[#0b1c30]">
      <Header />
      <Hero />
      <Features />
      <FeaturedNodes />
      <Cta />
      <Footer />
    </main>
  );
}
