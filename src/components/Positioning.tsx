import { ArrowRight, Briefcase, UserRound, Users } from 'lucide-react';
import { useLang } from '../LangContext';

const ICONS = [Users, Briefcase, UserRound];

export default function Positioning({ onConsult }: { onConsult: () => void }) {
  const { t } = useLang();
  const p = t.positioning;
  if (!p) return null;
  return (
    <section className="relative py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-xs tracking-[0.3em] uppercase text-gold-400">{p.eyebrow}</div>
        <h2 className="mt-3 font-serif-display text-3xl md:text-4xl text-white">{p.title}</h2>
        <p className="mt-4 max-w-3xl text-[17px] leading-[1.9] text-slate-300">{p.subtitle}</p>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {p.cards.map((c, i) => {
            const Icon = ICONS[i] ?? Users;
            return (
              <article key={c.title} className="p-6 rounded-2xl border border-slate-800/70 bg-navy-900/40 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-500/15 text-gold-300">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="text-lg font-semibold text-white">{c.title}</h3>
                </div>
                <p className="mt-4 text-[15px] leading-[1.85] text-slate-400">{c.body}</p>
                <ul className="mt-4 space-y-2">
                  {c.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-slate-300">
                      <span className="text-gold-400">·</span>{pt}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 p-6 rounded-2xl border border-gold-500/30 bg-navy-900/60">
          <p className="flex-1 text-[17px] leading-[1.9] text-slate-200">{p.firstStep}</p>
          <button
            onClick={onConsult}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold-500 text-navy-950 font-semibold hover:bg-gold-400 transition-colors shrink-0"
          >
            {p.cta}<ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
