import { ArrowLeft, ArrowRight, Calendar, FileText, Layers } from 'lucide-react';
import { useLang } from '../LangContext';
import { getTheme, themeVars } from '../sectionTheme';
import { articleToPath } from '../nav';
import NavLink from './NavLink';
import FunnelCTA from './FunnelCTA';
import { getTopicPage, topicCopy, topicToPath, relatedTopics } from '../data/topicPages';
import { viewToPath } from '../nav';
import { authorCopy, AUTHOR } from '../author';
import { SECTIONS } from '../i18n';

/**
 * 主题聚合页（Topic Hub）。
 * 把散落在多个板块、但共享同一搜索意图（如「黄金怎么存」）的文章聚成一张主题页，
 * 用精准 title + 聚合内链 + CollectionPage JSON-LD 命中长尾词，并把权重在集群内传递。
 * SEO：页面元信息与 CollectionPage JSON-LD 见 seo.ts 的 topic 分支。
 */
export default function TopicPage({
  topicId,
  onConsult,
}: {
  topicId: string;
  onConsult: () => void;
}) {
  const { t, lang } = useLang();
  const topic = getTopicPage(topicId);
  const copy = topicCopy(topicId, lang);
  const theme = getTheme(topic?.section ?? 'assetmap');
  const vars = themeVars(theme);
  const c = authorCopy(lang);

  // 聚合主题命中的文章（跨板块按 id 查找，保留主题页定义的顺序）
  const articles = (topic?.articleIds ?? []).flatMap((id) => {
    for (const sec of SECTIONS) {
      const a = (t.articles[sec] ?? []).find((x) => x.id === id);
      if (a) return [{ section: sec, a }];
    }
    return [];
  });

  if (!topic) {
    // 未知主题：兜底回首页列表（理论上不会走到，parsePath 已拦截）
    return (
      <div className="relative min-h-screen pt-28 pb-24" style={{ background: theme.pageBg }}>
        <div className="relative max-w-[900px] mx-auto px-6 text-slate-300">主题不存在</div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-28 pb-24" style={{ background: theme.pageBg }}>
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="relative max-w-[1000px] mx-auto px-6 lg:px-10">
        <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-base text-slate-300">
          <NavLink
            href="/"
            style={vars}
            className="inline-flex items-center gap-1.5 hover:text-[color:var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t.nav.home}
          </NavLink>
          {topic && (
            <>
              <span className="text-slate-600">/</span>
              <NavLink
                href={viewToPath(topic.section)}
                style={vars}
                className="hover:text-[color:var(--accent)] transition-colors"
              >
                {t.nav[topic.section]}
              </NavLink>
            </>
          )}
          <span className="text-slate-600">/</span>
          <span>{copy.nav}</span>
        </nav>

        {/* ── 专题导读 ─────────────────────────────────── */}
        <header className="mt-10">
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium tracking-widest border"
            style={{ color: theme.accent, borderColor: `${theme.accent}55`, background: `${theme.accent}14` }}
          >
            <FileText className="w-3.5 h-3.5" />
            {copy.subtitle}
          </span>
          <h1 className="mt-5 font-serif-display text-4xl md:text-5xl text-white leading-tight text-balance">
            {copy.title}
          </h1>
          <p className="mt-6 text-slate-300 leading-[1.9] text-[17px] max-w-3xl">
            {copy.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-slate-300">
            <span className="inline-flex items-center gap-2">
              <FileText className="w-4 h-4" style={{ color: theme.accent }} />
              {articles.length} {t.articlePage.listTitle}
            </span>
            <span className="inline-flex items-center gap-2">
              <img
                src={AUTHOR.photo}
                alt={c.name}
                className="w-5 h-5 rounded-full object-cover"
                loading="lazy"
              />
              {c.name} · {c.jobTitle}
            </span>
          </div>
        </header>

        <img src={`/sections/${topic.section}.webp`} alt="" className="mt-10 w-full aspect-[16/9] object-cover rounded-2xl border border-slate-800" loading="lazy" onError={(e)=>{(e.target as HTMLImageElement).style.display='none';}} />

        {/* ── 专题正文（支柱页主体，目前仅中文） ─────────── */}
        {copy.body && (
          <section className="mt-12">
            <p dir="auto" className="text-slate-200 leading-[1.9] text-[17px]">
              {copy.body.lead}
            </p>
            <div className="mt-12 space-y-14">
              {copy.body.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 dir="auto" className="font-serif-display text-xl md:text-2xl text-white leading-snug">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      dir="auto"
                      className="mt-4 text-slate-300 leading-[1.9] text-[17px]"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 h-px hairline" />

        {/* ── 聚合文章卡 ───────────────────────────────── */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {articles.map(({ section, a }) => (
            <NavLink
              key={a.id}
              href={articleToPath(section, a.slug || a.id)}
              style={vars}
              className={`theme-card group block p-8 ${theme.frameClass}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">
                  <Layers className="w-3.5 h-3.5" />
                  {t.nav[section]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {a.date}
                </span>
              </div>
              <h2 className="mt-4 font-serif-display text-xl md:text-2xl text-white leading-snug group-hover:text-gold-200 transition-colors">
                {a.title}
              </h2>
              {a.subtitle && <div className="mt-1.5 text-sm card-sub opacity-80">{a.subtitle}</div>}
              {a.summary && (
                <p className="mt-3 text-base text-slate-300 leading-[1.85] line-clamp-3">{a.summary}</p>
              )}
              <div className="mt-4 flex items-center gap-1.5 text-base card-cta">
                {t.articlePage.readMore}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </NavLink>
          ))}
        </div>

        {/* ── 兄弟专题回链：同一搜索意图簇互相传递权重 ─────── */}
        {relatedTopics(topicId).length > 0 && (
          <section className="mt-12" aria-label={t.articlePage.listTitle}>
            <h2 className="font-serif-display text-xl text-white">
              {t.articlePage.listTitle}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {relatedTopics(topicId).map((tp) => {
                const tc = topicCopy(tp.id, lang);
                return (
                  <NavLink
                    key={tp.id}
                    href={topicToPath(tp.id)}
                    style={vars}
                    className="theme-card group block p-8"
                  >
                    <div className="text-sm tracking-[0.15em] uppercase" style={{ color: theme.accent }}>
                      {tc.subtitle}
                    </div>
                    <h3 className="mt-3 font-serif-display text-xl text-white leading-snug">
                      {tc.title}
                    </h3>
                    <div className="mt-3 flex items-center gap-1.5 text-base card-cta">
                      {t.articlePage.readMore}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </NavLink>
                );
              })}
            </div>
          </section>
        )}

        <FunnelCTA t={t} onConsult={onConsult} />
      </div>
    </div>
  );
}
