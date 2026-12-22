import type { Lang } from './i18n/types';

/**
 * 作者实体（E-E-A-T 单一来源）。
 * 全站署名、作者卡、JSON-LD Person 均从此取数，勿在别处硬编码。
 *
 * 合规口径（已确认）：提及行业与资历，**不写具体公司名**——
 * worksFor / jobTitle 一律使用描述性表述「香港大型保险经纪公司」。
 */
export const AUTHOR = {
  /** 署名（按语言取 name） */
  nameZh: '行者',
  nameEn: 'Holive',
  /** 形象照（站内路径，400×400 JPG，约 17KB） */
  photo: '/author/holive.jpg',
  /** 作者实体页锚点（关于页） */
  aboutPath: '/about',
  /** 十余年从业的量化口径 */
  years: '10+',
  /** 跨平台身份（sameAs）：用于 E-E-A-T 实体关联，把作者在社媒的可信身份与站内 Person 打通 */
  sameAs: [
    'https://www.xiaohongshu.com/user/profile/753326111',
    'https://x.com/FinanceArk',
    'https://www.lumcog.com',
  ] as string[],
  /**
   * 站点本体（Organization 实体）的 sameAs。
   * 微信公众号（Fin-Ark）与 X（FinanceArk）是「网站」这个主体的对外账号，
   * lumcog.com 是关联站点；作者个人账号只挂在 Person.sameAs 上，避免实体混同。
   */
  orgSameAs: [
    'https://x.com/FinanceArk',
    'https://www.lumcog.com',
  ] as string[],
  /**
   * 微信公众号身份。微信没有可被公开抓取的公众号主页 URL：
   * gh_ 原始 ID 与微信号都不能拼成网址（微信明确 gh_ 无法在前台搜索到公众号），
   * 因此用 schema.org 的 identifier 记录，不塞进 sameAs——
   * sameAs 只放 Google 能实际抓取并验证的权威页面，塞打不开的链接反而是负信号。
   */
  wechat: {
    originalId: 'gh_3aaf6f34c7a2',
    accountId: 'Fin-Ark',
  },
  /** Organization JSON-LD 的官方身份标识，供 seo.ts 的 publisher / 首页实体共用。 */
  orgIdentifiers: [
    { '@type': 'PropertyValue', propertyID: 'WeChat Original ID', value: 'gh_3aaf6f34c7a2' },
    { '@type': 'PropertyValue', propertyID: 'WeChat Official Account ID', value: 'Fin-Ark' },
  ],
} as const;

export type AuthorCopy = {
  name: string;
  jobTitle: string;
  /** 所属机构（描述性，不写具体公司名） */
  org: string;
  /** 署名短版（放 byline / 作者卡） */
  bio: string;
  /** 合规披露（文末固定段落） */
  disclosure: string;
};

const COPY: Record<Lang, AuthorCopy> = {
  zh: {
    name: AUTHOR.nameZh,
    jobTitle: '财富顾问',
    org: '香港大型保险经纪公司',
    bio: '主理人行者常驻深圳，身后有团队支持，团队成员均有十年以上保险一线从业背景；现于香港大型保险经纪公司任财富顾问，专注港新储蓄险、信托与海外资产配置。',
    disclosure:
      '本文为财富知识分享，不构成任何投资建议或保险产品要约。具体产品收益、条款与合规要求，请以持牌机构正式文件为准，并在做出决策前咨询合资格的专业顾问。',
  },
  en: {
    name: AUTHOR.nameEn,
    jobTitle: 'Wealth Consultant',
    org: 'a major Hong Kong insurance brokerage',
    bio: 'Holive has over a decade of frontline wealth-planning experience across multiple insurers in mainland China, and now serves as a wealth consultant at a major Hong Kong insurance brokerage, focused on HK savings insurance, family trusts, and offshore asset allocation.',
    disclosure:
      'This article is for financial education only. It does not constitute investment advice or an offer of any insurance product. Refer to licensed institutions for product terms, and consult a qualified professional advisor before making decisions.',
  },
  es: {
    name: AUTHOR.nameEn,
    jobTitle: 'Consultor patrimonial',
    org: 'una importante correduría de seguros de Hong Kong',
    bio: 'Holive cuenta con más de una década de experiencia en planificación patrimonial en varias aseguradoras de China continental, y actualmente es consultor patrimonial en una importante correduría de seguros de Hong Kong.',
    disclosure:
      'Este artículo es solo divulgación de conocimientos financieros y no constituye asesoramiento de inversión ni oferta de productos de seguros. Consulte a un asesor profesional cualificado antes de tomar decisiones.',
  },
  ar: {
    name: AUTHOR.nameEn,
    jobTitle: 'مستشار ثروات',
    org: 'شركة وساطة تأمين كبرى في هونغ كونغ',
    bio: 'يمتلك هوليف أكثر من عشر سنوات من الخبرة في التخطيط المالي عبر شركات تأمين متعددة في الصين، ويعمل الآن مستشار ثروات في شركة وساطة تأمين كبرى في هونغ كونغ.',
    disclosure:
      'هذه المقالة لمشاركة المعرفة المالية فقط، ولا تشكل نصيحة استثمارية أو عرضاً لمنتج تأميني. يرجى استشارة مستشار محترف مؤهل قبل اتخاذ القرارات.',
  },
};

export function authorCopy(lang: Lang): AuthorCopy {
  return COPY[lang];
}

/** JSON-LD Person 实体（供 seo.ts 组装，origin 为绝对前缀）。 */
export function authorPersonNode(origin: string, lang: Lang): Record<string, unknown> {
  const c = COPY[lang];
  return {
    '@type': 'Person',
    name: AUTHOR.nameZh,
    alternateName: AUTHOR.nameEn,
    jobTitle: c.jobTitle,
    worksFor: { '@type': 'Organization', name: c.org },
    description: c.bio,
    image: origin + AUTHOR.photo,
    url: origin + withLangPath(lang, AUTHOR.aboutPath),
    sameAs: AUTHOR.sameAs,
  };
}

/** 给路径加语言前缀（zh 为默认语言仍保留前缀，与全站路由约定一致）。 */
function withLangPath(lang: Lang, path: string): string {
  return `/${lang}${path}`;
}
