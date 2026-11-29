import { ArrowLeft, ArrowRight, FileText, Layers, BookOpen } from 'lucide-react';
import { useLang } from '../LangContext';
import { getTheme, themeVars } from '../sectionTheme';
import { topicCopy, topicToPath, TOPIC_PAGES } from '../data/topicPages';
import { seriesCopy, seriesPartCopy } from '../data/guardianSeries';
import { type SectionId } from '../i18n';
import NavLink from './NavLink';
import FunnelCTA from './FunnelCTA';

/**
 * 系列专题清单页（/topics）—— 全站内容地图。
 * 一张页把全部「系列专题」列全，方便读者与搜索引擎一眼看到站内系统性内容。
 * - 系列专题（topic hub）：按搜索意图聚合文章（如 /gold-storage），有独立 URL、正文与结构化数据。
 * - 守护者觉醒：唯一按阅读顺序连载的系列（30 讲 + 番外 6 篇），有独立聚合页 /guardian。
 */
export default function TopicsIndexPage({ onConsult }: { onConsult: () => void }) {
  const { t, lang } = useLang();

  return (
    <div className="relative min-h-screen pt-28 pb-24 bg-[#0B0F17]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="relative max-w-[900px] mx-auto px-6 lg:px-10">
        <NavLink
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-gold-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.articlePage.backLabel}
        </NavLink>

        <header className="mt-8">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium tracking-widest border border-gold-500/40 bg-gold-500/10 text-gold-300">
            <BookOpen className="w-3.5 h-3.5" />
            {t.nav.topics}
          </span>
          <h1 className="mt-5 font-serif-display text-3xl md:text-4xl text-white leading-tight text-balance">
            系列专题
          </h1>
          <p className="mt-5 text-slate-300 leading-[1.85] text-[15px] md:text-base max-w-3xl">
            站内同一主题的文章会聚成一张<strong className="text-slate-100">系列专题</strong>页（有独立网址，方便一次看全），
            下面是全部清单。
          </p>
        </header>

        {/* ── 系列专题 ─────────────────────────────────── */}
        <section className="mt-12">
          <h2 className="font-serif-display text-xl md:text-2xl text-white">系列专题</h2>
          <p className="mt-2 text-sm text-slate-500">按搜索意图聚合，每张页有独立网址、命中一个长尾词族。</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {TOPIC_PAGES.map((tp) => {
              const copy = topicCopy(tp.id, lang);
              const theme = getTheme(tp.section);
              const vars = themeVars(theme);
              return (
                <NavLink
                  key={tp.id}
                  href={topicToPath(tp.id)}
                  style={vars}
                  className="theme-card group block p-5"
                >
                  <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase" style={{ color: theme.accent }}>
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    {copy.subtitle}
                  </div>
                  <h3 className="mt-2.5 font-serif-display text-lg text-white leading-snug group-hover:text-gold-200 transition-colors">
                    {copy.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-3">{copy.intro}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                    <span>{t.nav[tp.section]} · {tp.articleIds.length} {t.articlePage.listTitle}</span>
                    <span className="inline-flex items-center gap-1 text-sm card-cta">
                      {t.articlePage.readMore}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </NavLink>
              );
            })}
          </div>
        </section>

        {/* ── 阅读系列（守护者觉醒）────────────────── */}
        <section className="mt-14">
          <h2 className="font-serif-display text-xl md:text-2xl text-white">阅读系列</h2>
          <p className="mt-2 text-sm text-slate-500">按阅读顺序连载，有独立聚合页，一篇接一篇往下读。</p>
          <div className="mt-5 space-y-4">
            {/* 守护者觉醒：板块即系列，有独立聚合页 */}
            <SeriesCard
              href="/guardian"
              themeSection="guardian"
              badge={seriesCopy(lang).tag}
              title={seriesCopy(lang).name}
              intro={seriesCopy(lang).intro}
              meta={`${SERIES_TOTAL()} ${t.articlePage.listTitle} · ${seriesPartCopy(lang).length} ${lang === 'zh' ? '辑' : 'volumes'}`}
              readMore={t.articlePage.readMore}
            />
          </div>
        </section>

        <FunnelCTA t={t} onConsult={onConsult} />
      </div>
    </div>
  );
}

function SERIES_TOTAL(): number {
  // 守护者系列总数（主线 30 + 番外 6），与 guardianSeries.ts 一致
  return 36;
}

function SeriesCard({
  href,
  themeSection,
  badge,
  title,
  intro,
  meta,
  readMore,
}: {
  href: string;
  themeSection: SectionId;
  badge: string;
  title: string;
  intro: string;
  meta: string;
  readMore: string;
}) {
  const theme = getTheme(themeSection);
  const vars = themeVars(theme);
  return (
    <NavLink href={href} style={vars} className="theme-card group block p-6">
      <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase" style={{ color: theme.accent }}>
        <Layers className="w-3.5 h-3.5 shrink-0" />
        {badge}
      </div>
      <h3 className="mt-2.5 font-serif-display text-xl text-white leading-snug group-hover:text-gold-200 transition-colors">
        {title}
      </h3>
      <p className="mt-2 text-sm text-slate-400 leading-relaxed">{intro}</p>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>{meta}</span>
        <span className="inline-flex items-center gap-1 text-sm card-cta">
          {readMore}
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </NavLink>
  );
}
