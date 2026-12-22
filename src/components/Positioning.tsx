import { Briefcase, UserRound, Users } from 'lucide-react';
import { useLang } from '../LangContext';

const ICONS = [Users, Briefcase, UserRound];

export default function Positioning({ onConsult: _onConsult }: { onConsult: () => void }) {
  void _onConsult;
  const { t } = useLang();
  const p = t.positioning;
  if (!p) return null;
  return (
    <section className="relative py-20 bg-[linear-gradient(180deg,#0D2142_0%,#2A2440_38%,#3D2438_62%,#0D2142_100%)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-sm tracking-[0.3em] uppercase text-ember-300">{p.eyebrow}</div>
        <h2 className="mt-3 font-serif-display text-3xl md:text-4xl dawn-gradient-text">{p.title}</h2>
        <p className="mt-4 max-w-3xl text-[17px] leading-[1.9] text-slate-200">{p.subtitle}</p>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {p.cards.map((c, i) => {
            const Icon = ICONS[i] ?? Users;
            return (
              <article key={c.title} className="p-6 rounded-2xl border border-ember-400/25 bg-navy-800/50 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-ember-500/20 text-ember-300">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="text-lg font-semibold text-white">{c.title}</h3>
                </div>
                <p className="mt-4 text-base leading-[1.85] text-slate-200">{c.body}</p>
                <ul className="mt-4 space-y-2">
                  {c.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-base text-slate-300">
                      <span className="text-ember-400">·</span>{pt}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
