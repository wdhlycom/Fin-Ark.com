import { useLang } from '../LangContext';
import { SECTIONS, type SectionId } from '../i18n';
import { viewToPath } from '../nav';
import NavLink from './NavLink';

export default function Footer({ onNavigate }: { onNavigate: (id: SectionId | 'home') => void }) {
  const { t } = useLang();
  return (
    <footer className="relative bg-[linear-gradient(180deg,#33202E_0%,#4A2630_40%,#6E2F33_75%,#33202E_100%)] pt-28 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#E8E2D9] via-[#E8E2D9]/30 to-transparent pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <NavLink href="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Finark"
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <div>
                <div className="text-lg font-semibold tracking-[0.2em] text-white">
                  {t.brand.name}
                </div>
                <div className="text-sm tracking-[0.3em] text-slate-400">
                  {t.brand.tagline}
                </div>
              </div>
            </NavLink>
            <p className="mt-5 text-base text-slate-300 leading-relaxed max-w-md">
              {t.footer.disclaimer}
            </p>
            <div className="mt-5 text-sm tracking-[0.15em] text-ember-300/90 uppercase">
              {t.footer.addr}
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-8">
            <div className="text-sm tracking-[0.2em] text-slate-400 uppercase">
              {t.footer.links}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {SECTIONS.map((s) => (
                <NavLink
                  key={s}
                  href={viewToPath(s)}
                  className="text-base text-slate-300 hover:text-gold-300 transition-colors text-left"
                >
                  {t.nav[s]}
                </NavLink>
              ))}
              <NavLink
                href="/topics"
                className="text-base text-slate-300 hover:text-gold-300 transition-colors text-left"
              >
                {t.nav.topics}
              </NavLink>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/60 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm">
          <span className="text-slate-600">© {new Date().getFullYear()} fin-ark.com</span>
          <span className="text-slate-400">{t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
