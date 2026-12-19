import type { Lang, SectionId } from './i18n/types';
export type CategoryDef = { slug: string; zh: string; en: string };
export const SECTION_CATEGORIES: Record<SectionId, CategoryDef[]> = {
  viewpoint: [
    { slug: 'world-order', zh: '世界格局', en: 'World Order' },
    { slug: 'currencies', zh: '汇率货币', en: 'Currencies' },
    { slug: 'cycle-risk', zh: '周期风险', en: 'Cycle Risk' },
    { slug: 'outside-views', zh: '他山之石', en: 'Outside Views' },
  ],
  allocation: [
    { slug: 'principles', zh: '配置理念', en: 'Principles' },
    { slug: 'gold', zh: '黄金资产', en: 'Gold' },
    { slug: 'trust', zh: '信托传承', en: 'Trusts & Succession' },
    { slug: 'family-office', zh: '家族办公室', en: 'Family Office' },
  ],
  insurance: [
    { slug: 'hong-kong', zh: '香港保险', en: 'Hong Kong Insurance' },
    { slug: 'singapore', zh: '新加坡保险', en: 'Singapore Insurance' },
    { slug: 'united-states', zh: '美国保险', en: 'US Insurance' },
    { slug: 'comparison', zh: '港新对比', en: 'Market Comparison' },
  ],
  property: [
    { slug: 'hong-kong-property', zh: '香港房产', en: 'Hong Kong Property' },
    { slug: 'singapore-property', zh: '新加坡房产', en: 'Singapore Property' },
    { slug: 'property-vs-insurance', zh: '房保对比', en: 'Property vs Policy' },
  ],
  capital: [
    { slug: 'hk-stocks', zh: '香港股市', en: 'Hong Kong Stocks' },
    { slug: 'us-stocks', zh: '美国股市', en: 'US Stocks' },
    { slug: 'global-equities', zh: '全球股权', en: 'Global Equities' },
    { slug: 'emerging-assets', zh: '新型资产', en: 'Emerging Assets' },
  ],
  account: [
    { slug: 'bank-account', zh: '银行开户', en: 'Bank Accounts' },
    { slug: 'account-care', zh: '账户维护', en: 'Account Care' },
    { slug: 'tax-crs', zh: '税务自查', en: 'Tax & CRS Check' },
  ],
};
export const categoryLabel = (section: SectionId, slug: string | undefined, lang: Lang): string => {
  const c = SECTION_CATEGORIES[section]?.find((x) => x.slug === slug);
  return c ? (lang === 'zh' ? c.zh : c.en) : (slug ?? '');
};
export const isCategory = (section: string, slug: string): boolean =>
  (SECTION_CATEGORIES[section as SectionId] ?? []).some((c) => c.slug === slug);
