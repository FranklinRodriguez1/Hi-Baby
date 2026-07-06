function SocialIcon({ label, path }: { label: string; path: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="cyber-transition grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-300 hover:border-[#00f8f8]/35 hover:text-[#00f8f8]"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
        <path d={path} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      </svg>
    </a>
  );
}

export default function FooterShop() {
  return (
    <footer className="cyber-footer px-4 py-14 text-slate-200 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 pt-12 md:grid-cols-4">
        <div>
          <h2 className="text-lg font-black tracking-[-0.08em] text-white">HI BABY</h2>
          <p className="mt-4 max-w-xs text-sm leading-7 text-slate-300">
            Creamos equipamiento infantil con precisión, diseño limpio y una visión tecnológica para familias que buscan algo superior.
          </p>
          <div className="mt-6 flex gap-3">
            <SocialIcon
              label="Abrir Instagram"
              path="M7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17V7A3.5 3.5 0 0 1 7 3.5Zm5 4.3a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4Zm4.8-.8h.01"
            />
            <SocialIcon
              label="Abrir TikTok"
              path="M12 5v8.2a3.8 3.8 0 1 1-3.1-3.7V5h3.1Zm0 0c1.1 2 2.6 3.1 4.8 3.3"
            />
            <SocialIcon
              label="Abrir Facebook"
              path="M14 8.5h2.6V6.2H14c-1.8 0-3.2 1.4-3.2 3.2v1.4H9v2.4h1.8V18h2.5v-4.8h2.1l.4-2.4h-2.5V9.4c0-.5.4-.9.8-.9Z"
            />
          </div>
        </div>

        <div>
          <h3 className="text-xs font-black tracking-[0.18em] text-[#00f8f8]">ENLACES RÁPIDOS</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            <li>
              <a href="#" className="cyber-transition hover:text-white">
                Política de Privacidad
              </a>
            </li>
            <li>
              <a href="#" className="cyber-transition hover:text-white">
                Términos del Servicio
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-black tracking-[0.18em] text-[#00f8f8]">SOPORTE</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            <li>
              <a href="#" className="cyber-transition hover:text-white">
                Información de Envío
              </a>
            </li>
            <li>
              <a href="#" className="cyber-transition hover:text-white">
                Soporte de WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-black tracking-[0.18em] text-[#00f8f8]">BOLETÍN INFORMATIVO</h3>
          <form className="mt-5">
            <label htmlFor="newsletter-email" className="sr-only">
              Correo Electrónico
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Correo Electrónico"
              className="newsletter-input w-full border-b border-white/20 bg-transparent pb-3 text-sm text-white outline-none"
            />
            <button
              type="submit"
              className="cyber-transition mt-4 rounded-sm border border-[#00f8f8]/30 px-5 py-3 text-xs font-black tracking-[0.14em] text-[#0b1c30] bg-[#00f8f8] hover:bg-white"
            >
              UNIRME
            </button>
          </form>
        </div>
      </div>

      <p className="mt-12 text-center text-[0.66rem] font-semibold tracking-[0.2em] text-slate-400">
        © 2024 HI BABY. INGENIERÍA PARA LA PRÓXIMA GENERACIÓN.
      </p>
    </footer>
  );
}
