import type { Lang } from '../i18n/types';
import { TOPIC_BODY, type TopicBody } from './topicBody.gen';

/**
 * 主题聚合页（Topic Hub）—— 单一数据来源。
 *
 * 为什么建这个：GSC 数据显示「黄金储存 / 信托传承」等具体意图词有高展示但排名靠后
 * （gold storage hong kong 排 23、保险信托 排 30、fiduciary services 排 72），
 * 根因是这些词的流量散落在单篇孤岛文章上，没有一张「主题页」把相关文章聚成一个主题集群，
 * Google 无法判断站内有系统性内容。专题页用精准 title + 聚合内链 + CollectionPage 结构化数据，
 * 命中长尾词的搜索意图，同时把权重在集群内传递。
 *
 * 与板块页（/s/gold 等泛分类）的区别：
 * 板块页是「泛分类」（黄金储备），匹配大词；专题页是「精准意图」（黄金怎么存/存哪），匹配长尾词。
 * 两者不冲突，专题页是板块页的细分增强。
 */

export type TopicPage = {
  /** 站点内唯一 id（= URL 路径段，如 'gold-storage'） */
  id: string;
  /** 归属板块（用于取主题色 / 卡片样式） */
  section: 'viewpoint' | 'allocation' | 'insurance' | 'capital';
  /** 对应二级导航分类 slug（专题卡按二级分类置顶/分组）；系列专题用 '__topics__' */
  category: string;
  /** 聚合的文章 id 列表（跨语言用同一 id 配对，与全站约定一致） */
  articleIds: string[];
};

export type TopicCopy = {
  /** 导航标签（短） */
  nav: string;
  /** H1 标题（含目标关键词） */
  title: string;
  /** 副标题 / 栏目标签 */
  subtitle: string;
  /** 导语（150–250 字，直接回答「这页讲什么、读者能得到什么」） */
  intro: string;
  /** meta description（独立成立，不回显标题） */
  description: string;
  /** 专题正文（目前仅中文；其余语言补齐后自动显示） */
  body?: TopicBody;
};

/** 全站已注册的主题页（后续加专题只在这里追加，无需改代码） */
export const TOPIC_PAGES: TopicPage[] = [
  {
    id: 'guardian',
    section: 'viewpoint',
    category: '__topics__',
    articleIds: [
      'wealth-ark-uncertain-era',
      'mass-extinction-survival-guide',
      'wealth-foundation-is-force',
      'banality-evil-wealth-shrink',
      'civilization-bull-bear-cycle',
      'offshore-mindset-primer',
      'low-trust-defense-strategy',
      'hongkong-antifragile-first-stop',
      'rmb-rate-hidden-erosion',
      'hk-linked-rate-stability',
      'credit-money-endgame-gold-dollar',
      'uk-gilt-safety-illusion',
      'buy-borrow-die-policy-financing',
      'family-office-core-logic',
      'tax-planning-crs-era',
      'single-asset-death-trap',
      'fund-industry-harvest-trap',
      'cyclical-investing-iron-rule',
      'wealth-inheritance-trust-solution',
      'hongkong-bank-account-pass',
      'usd-policy-legal-shield',
      'talent-visa-asset-strategy',
      'antifragile-portfolio-blueprint',
      'offshore-account-lifecycle',
      'cross-generational-firewall',
      'asset-checkup-ten-metrics',
      'next-decade-wealth-guard',
    ],
  },
  {
    id: 'gold-storage',
    section: 'allocation',
    category: 'gold',
    articleIds: [
      'gold-central-banks-china-russia',
      'gold-1971-gold-standard-end',
      'gold-is-insurance-not-investment',
      'gold-5-percent',
      'gold-paper-vs-physical',
      'gold-paper-crisis-risk',
      'gold-where-to-store',
      'gold-where-to-store-risk',
      'gold-tokenized-decision',
      'hk-gold-hub-strategy',
      'hk-vs-shuibei-gold',
      'hk-tokenized-gold-what',
      'hk-tokenized-gold-market',
      'emerging-btc-digital-gold',
    ],
  },
  {
    id: 'trust-succession',
    section: 'allocation',
    category: 'trust',
    articleIds: [
      'trust-vs-insurance-vs-will',
      'trust-threshold',
      'trust-poor-man-version',
      'trust-china-family-office',
      'trust-vcc-cost',
      'fiduciary-services',
      'hk-policy-split-inheritance',
      'wealth-inheritance-trust-solution',
      'cross-generational-firewall',
    ],
  },
  {
    // GSC：分红实现率 / 保險實現率 / 紅利實現率 / 壽險 IRR 词族 20 词 95 展示，
    // 加权排名 44.19（全站最差），是「有展示、无点击」里最值得用专题页承接的一组。
    id: 'dividend-fulfillment',
    section: 'insurance',
    category: 'hong-kong',
    articleIds: [
      'ark-dividend-rate',
      'hk-compound-irr',
      'sg-us-hk-insurance-compare',
      'hk-vs-mainland-annuity',
      'hk-vs-mainland-wholelife',
      'fund-industry-harvest-trap',
    ],
  },
  {
    // GSC：multi currency savings insurance(40) / premium financing(14) /
    // whole life insurance(4) / 保單融資(3) / 保單抵押(3)，9 词 72 展示、加权 43.73 名。
    id: 'multi-currency-savings',
    section: 'insurance',
    category: 'hong-kong',
    articleIds: [
      'hk-multi-currency-account',
      'hk-premium-financing',
      'buy-borrow-die-policy-financing',
      'us-iul-premium-financing',
      'usd-policy-legal-shield',
    ],
  },
  {
    id: 'us-stock',
    section: 'capital',
    category: 'us-stocks',
    articleIds: [
      'us-stock-wealth-migration',
      'us-stock-rigid-bubble',
      'us-stock-financialization-1970s',
      'us-stock-23hour-trading',
    ],
  },
];

/** 构建期护栏：主题 id 不重复、每个主题至少 1 篇文章。 */
{
  const ids = TOPIC_PAGES.map((t) => t.id);
  if (new Set(ids).size !== ids.length) throw new Error('[topicPages] duplicate topic id');
  for (const t of TOPIC_PAGES) {
    if (t.articleIds.length === 0) throw new Error(`[topicPages] topic "${t.id}" has no articles`);
  }
}

/** 按 id 查主题页。 */
export function getTopicPage(id: string): TopicPage | undefined {
  return TOPIC_PAGES.find((t) => t.id === id);
}

/** 主题页文案（按语言；es/ar 缺失时回退 en，与全站多语言约定一致）。 */
export function topicCopy(id: string, lang: Lang): TopicCopy {
  const table: Record<string, Partial<Record<Lang, TopicCopy>>> = {
    'guardian': {
      zh: {
        nav: '守护者的觉醒',
        title: '守护者的觉醒：不确定时代的财富守护系列',
        subtitle: '守护者系列 · 27讲 · 按编号阅读',
        intro:
          '不确定时代，如何守护家庭财富不缩水、不被冻结、不被传承卡住？本系列按创作编号串联27讲，分四辑：第一辑财富观觉醒（01-07），从反脆弱启蒙到低信任防御；第二辑离岸与香港（08-12、21、23、25），讲汇率、货币终局与离岸落地；第四辑工具与架构（13-15、17-20、22、24、27-28、30），从保单融资、家族信托到CRS与资产体检，把守护落成可执行的架构。建议按编号顺序读。',
        description:
          '守护者的觉醒系列27讲：财富观觉醒、离岸与香港、工具与架构，从世界观到可落地的家庭财富守护架构，按编号串联阅读。',
      },
      en: {
        nav: 'Awakening of the Guardian',
        title: 'The Awakening of the Guardian: Guarding Family Wealth in an Uncertain Era',
        subtitle: 'Guardian Series · 27 chapters · Read in order',
        intro:
          'How do you keep family wealth from shrinking, freezing, or getting stuck in succession? This 27-chapter series runs in numbered order across three volumes: Awakening Mindset (01-07), Offshore & Hong Kong (08-12, 21, 23, 25), and Tools & Architecture (13-15, 17-20, 22, 24, 27-28, 30) — from worldview to executable architecture. Read in sequence.',
        description:
          'The Awakening of the Guardian: 27 chapters on guarding family wealth, from mindset and offshore landing to trusts, CRS and asset checkups.',
      },
    },
    'gold-storage': {
      zh: {
        nav: '金属之王',
        title: '金属之王：黄金为什么是保险，不是投资',
        subtitle: '黄金专题 · 实物本位 · 无对手方资产',
        intro:
          '黄金不用来发财，用来保命。本专题把黄金这件事从头讲到尾：各国央行为什么在偷偷换掉美债、1971 年金本位为何一去不回、纸黄金与实物金条在危机时的天壤之别、黄金放哪才躲得过极端风险，以及代币化黄金能不能碰。看完你会明白：黄金守不住增长，但守得住底线，家庭资产里该留一块谁都拿不走的硬底仓。',
        description:
          '黄金为什么是保险而不是投资：央行购金与去美元化、1971年金本位终结、纸黄金与实物金条的危机差异、黄金存放的司法辖区风险、代币化黄金的三个必问问题——讲清家庭该如何配置实物黄金。',
      },
      en: {
        nav: 'King of Metals',
        title: 'The King of Metals: Why Gold Is Insurance, Not an Investment',
        subtitle: 'Gold Topic · Physical Standard · No-Counterparty Asset',
        intro:
          'Gold is not for getting rich — it is for staying alive. This topic covers gold from start to finish: why central banks are quietly swapping out US Treasuries, why the gold standard died for good in 1971, how paper gold and physical bullion diverge in a crisis, where to store gold to survive extreme risk, and whether tokenized gold is worth touching. By the end you will see why gold cannot protect growth but can protect your floor — and why every household should hold a hard asset no one can take away.',
        description:
          'Why gold is insurance rather than an investment: central-bank buying and de-dollarization, the 1971 end of the gold standard, paper vs physical gold in a crisis, jurisdiction risk in gold storage, and the three questions to ask before touching tokenized gold.',
      },
      es: {
        nav: 'Rey de los Metales',
        title: 'El Rey de los Metales: por qué el oro es un seguro, no una inversión',
        subtitle: 'Tema de Oro · Patrón Físico · Activo sin contraparte',
        intro:
          'El oro no sirve para hacerse rico, sirve para mantenerse a flote. Este tema recorre el oro de principio a fin: por qué los bancos centrales están cambiando bonos del Tesoro en silencio, por qué el patrón oro murió para siempre en 1971, cómo se separan el oro papel y los lingotes físicos en una crisis, dónde guardar el oro para sobrevivir al riesgo extremo, y si el oro tokenizado merece la pena. Al final entenderás por qué el oro no protege el crecimiento pero sí tu suelo — y por qué cada familia debería guardar un activo duro que nadie pueda quitarle.',
        description:
          'Por qué el oro es un seguro y no una inversión: compras de bancos centrales y desdolarización, el fin del patrón oro en 1971, oro papel frente a oro físico en una crisis, el riesgo jurisdiccional de guardar oro y las tres preguntas sobre el oro tokenizado.',
      },
      ar: {
        nav: 'ملك المعادن',
        title: 'ملك المعادن: لماذا الذهب تأمين وليس استثماراً',
        subtitle: 'موضوع الذهب · المعيار المادي · أصل بلا طرف مقابل',
        intro:
          'الذهب ليس للثراء، بل للبقاء. يتناول هذا الموضوع الذهب من أوله إلى آخره: لماذا تستبدل البنوك المركزية سندات الخزانة بصمت، ولماذا انتهى معيار الذهب إلى الأبد عام 1971، وكيف يفترق الذهب الورقي عن السبائك المادية في الأزمات، وأين تخزّن الذهب لتصمد أمام المخاطر القصوى، وهل يستحق الذهب المرمّز العناء. وفي النهاية ستفهم لماذا لا يحمي الذهب النموّ لكنه يحمي قاعدتك — ولماذا ينبغي لكل عائلة أن تحتفظ بأصل صلب لا يستطيع أحد انتزاعه.',
        description:
          'لماذا الذهب تأمين وليس استثماراً: مشتريات البنوك المركزية والتخلّي عن الدولار، نهاية معيار الذهب عام 1971، الذهب الورقي مقابل المادي في الأزمات، مخاطر الولاية القضائية في التخزين، والأسئلة الثلاثة قبل لمس الذهب المرمّز.',
      },
    },
    'trust-succession': {
      zh: {
        nav: '信托传承',
        title: '信托、保险、遗嘱怎么选？家族财富传承工具对比与门槛',
        subtitle: '信托专题 · 传承隔离 · 债务防火墙',
        intro:
          '「要不要设信托」是离岸资产配置里最常被问、也最容易被话术带偏的问题。本专题把三种传承工具（信托 / 保险 / 遗嘱）放一起对比，讲清各自的效率、边界与适用门槛，并回答两个真问题：资产到多少才需要信托，以及港险凭什么被称为「穷人版家族信托」。',
        description:
          '要不要设家族信托，是离岸配置里最常被问、也最容易被话术带偏的问题。本专题把信托、保险、遗嘱三种传承工具放在一起对比，讲清各自的效率、边界与设立门槛，回答资产到多少才值得设信托，以及港险的保单拆分与更换受保人如何实现传承隔离。',
      },
      en: {
        nav: 'Trust & Succession',
        title: 'Trust vs Insurance vs Will: Choosing the Right Wealth Succession Tool',
        subtitle: 'Trust Topic · Succession Isolation · Debt Firewall',
        intro:
          '"Do I need a trust?" is the most-asked and most-misled question in offshore asset planning. This topic compares the three succession tools—trust, insurance, and will—side by side, clarifies their efficiency, boundaries, and entry thresholds, and answers two real questions: at what asset level does a trust become necessary, and why a Hong Kong policy is called the "poor man\'s family trust."',
        description:
          'Comparing trust, insurance, and will for family wealth succession: efficiency, boundaries, entry thresholds, and how HK insurance enables succession isolation.',
      },
      es: {
        nav: 'Fideicomiso y Sucesión',
        title: '¿Fideicomiso, seguro o testamento? Cómo elegir la herramienta de sucesión patrimonial',
        subtitle: 'Tema de Fideicomiso · Aislamiento Sucesorio · Cortafuegos de Deuda',
        intro:
          '«¿Necesito un fideicomiso?» es la pregunta más frecuente y la más manipulada en la planificación patrimonial offshore. Este tema compara las tres herramientas —fideicomiso, seguro y testamento—, aclara su eficiencia, sus límites y sus umbrales de entrada, y responde dos preguntas reales: a partir de qué nivel de patrimonio conviene un fideicomiso, y por qué un seguro de Hong Kong se conoce como «el fideicomiso familiar de los pobres».',
        description:
          'Comparativa de sucesión: fideicomiso, seguro y testamento — eficiencia, límites, umbral de patrimonio y cómo el seguro de Hong Kong aísla la herencia.',
      },
      ar: {
        nav: 'الصندوق والميراث',
        title: 'صندوق ائتماني أم تأمين أم وصية؟ اختيار أداة توريث الثروة المناسبة',
        subtitle: 'موضوع الصندوق · عزل الوراثة · جدار حماية الديون',
        intro:
          '«هل أحتاج صندوقاً ائتمانياً؟» هو السؤال الأكثر تكراراً والأسرع تضليلاً في التخطيط الخارجي للأصول. يقارن هذا الموضوع الأدوات الثلاث —الصندوق والتأمين والوصية— جنباً إلى جنب، ويوضح كفاءتها وحدودها وعتبات الدخول إليها، ويجيب عن سؤالين حقيقيين: عند أي مستوى من الأصول يصبح الصندوق ضرورياً، ولماذا يوصف تأمين هونغ كونغ بأنه «الصندوق العائلي للفقراء».',
        description:
          'مقارنة أدوات توريث الثروة: الصندوق والتأمين والوصية — الكفاءة والحدود وعتبات الدخول، وكيف يحقق تأمين هونغ كونغ عزل الوراثة.',
      },
    },
    'dividend-fulfillment': {
      zh: {
        nav: '分红实现率',
        title: '分红实现率怎么算？香港储蓄险 IRR 与红利达成率一次讲清',
        subtitle: '收益专题 · 分红实现率 · 长期 IRR',
        intro:
          '「计划书上写 7%，最后到底能拿到多少」是买香港储蓄险最该先问、却最常被跳过的问题。香港保监局要求保险公司公布分红实现率（也叫红利实现率、分紅實現率），它才是检验演示数字的公开标尺。本专题把这件事拆成三层：实现率的计算口径与基准利率由谁设定、IRR 高 1% 是否等于最后多拿 1%、以及 6%-7% 长期复利成立的前提。同时把跨市场分红险与内地增额终身寿、年金险的长期收益差异放在同一张桌上比较。',
        description:
          '分红实现率是检验香港储蓄险计划书收益的公开标尺。本专题讲清实现率怎么算、基准利率由谁设定、IRR 与红利达成率的区别、6%-7% 长期复利的前提，以及香港分红险与内地增额终身寿、年金险的长期收益差异。',
      },
      en: {
        nav: 'Dividend Fulfillment',
        title: 'Dividend Fulfillment Ratio: HK Savings Insurance IRR Explained',
        subtitle: 'Returns Topic · Fulfillment Ratio · Long-Term IRR',
        intro:
          'The question most buyers skip is the one that matters: how much of the 7% illustrated in a Hong Kong savings policy actually arrives. The Insurance Authority requires insurers to publish a dividend fulfillment ratio — the only public yardstick for checking illustrated returns. This topic works through it in three layers: how the ratio is calculated and who sets the reference rate, whether a 1% higher IRR means 1% more money at maturity, and what must hold true for 6%-7% long-term compounding. It also places participating policies from Hong Kong, Singapore and the US alongside mainland increasing whole life and annuity products, so the long-run return gap can be compared on the same table.',
        description:
          'Dividend fulfillment ratio is the public yardstick for Hong Kong savings insurance illustrations. How it is calculated, who sets the reference rate, IRR vs bonus payouts, and when 6%-7% compounding holds.',
      },
      es: {
        nav: 'Cumplimiento de dividendos',
        title: '¿Cómo se calcula el ratio de cumplimiento de dividendos? TIR y bonificaciones del ahorro en Hong Kong',
        subtitle: 'Tema de rentabilidad · Ratio de cumplimiento · TIR a largo plazo',
        intro:
          '«La ilustración dice 7%; ¿cuánto se cobra al final?» es la pregunta que más conviene hacer antes de contratar un seguro de ahorro en Hong Kong y que más a menudo se salta. El regulador exige a las aseguradoras publicar el ratio de cumplimiento de dividendos, la única vara pública para comprobar las cifras ilustradas. Este tema lo aborda en tres capas: cómo se calcula y quién fija la base, si un 1% más de TIR equivale a cobrar un 1% más, y qué condiciones exige un 6%-7% compuesto a largo plazo. También pone sobre la misma mesa las diferencias de rentabilidad entre las pólizas con participación en beneficios y los seguros y rentas del continente.',
        description:
          'El ratio de cumplimiento de dividendos es la vara pública para revisar las proyecciones del ahorro asegurado en Hong Kong. Cómo se calcula, TIR frente a bonificaciones, y cuándo se sostiene el 6%-7% compuesto.',
      },
      ar: {
        nav: 'نسبة تحقق الأرباح',
        title: 'كيف تُحسب نسبة تحقق الأرباح؟ شرح العائد الداخلي وأرباح وثائق الادخار في هونغ كونغ',
        subtitle: 'موضوع العائد · نسبة التحقق · العائد الداخلي طويل الأجل',
        intro:
          '«جدول الإيضاحات يقول 7%، فكم يصل في النهاية؟» هذا هو السؤال الذي ينبغي طرحه أولاً عند شراء وثيقة ادخار في هونغ كونغ، والذي كثيراً ما يُتجاوز. وتُلزم هيئة التأمين الشركات بنشر نسبة تحقق توزيعات الأرباح، وهي المقياس العلني الوحيد لمراجعة الأرقام المُوضَّحة. يتناول هذا الموضوع المسألة على ثلاث طبقات: كيف تُحسب النسبة ومن يحدد الأساس، وهل ارتفاع العائد الداخلي بنقطة يعني قبض نقطة أكثر، وما الشروط التي يقوم عليها تراكم 6-7% طويل الأجل. كما يضع على الطاولة نفسها الفارق في العائد بين وثائق المشاركة في الأرباح ومنتجات البرّ الرئيسي والمعاشات السنوية.',
        description:
          'نسبة تحقق توزيعات الأرباح هي المقياس العلني لمراجعة إيضاحات وثائق الادخار في هونغ كونغ: كيف تُحسب، والفرق بين العائد الداخلي والأرباح المصروفة، ومتى يصمد تراكم 6-7%.',
      },
    },
    'multi-currency-savings': {
      zh: {
        nav: '多元货币保单',
        title: '多元货币储蓄保险怎么选？香港保单货币转换、汇率对冲与保费融资',
        subtitle: '产品专题 · 多币种 · 保费融资',
        intro:
          '同一张香港保单里能放美元、港币、人民币，几年后还能换币种——这是多元货币储蓄保险最核心、也最容易被销售话术带过的结构。本专题把「选币种」和「加杠杆」两件事分开讲：货币转换的规则与成本、汇率对冲到底对冲了什么，以及保费融资、保单抵押用银行的钱放大保额时，收益与成本分别怎么变。',
        description:
          '多元货币储蓄保险怎么选：一张香港保单内美元、港币、人民币的转换规则与成本，汇率对冲的真实作用，以及保费融资、保单抵押放大保额时的收益与成本边界。',
      },
      en: {
        nav: 'Multi-Currency Policies',
        title: 'Multi-Currency Savings Insurance: Currency Switching and Premium Financing',
        subtitle: 'Product Topic · Multi-Currency · Premium Financing',
        intro:
          'A single Hong Kong policy can hold US dollars, Hong Kong dollars and renminbi, and switch between them years later. That structure is the defining feature of multi-currency savings insurance, and the part sales material most often glosses over. This topic separates two decisions that are usually bundled together: choosing a currency, and adding leverage. It covers the rules and costs of currency conversion, what FX hedging actually hedges, and how premium financing and policy collateral change both the return and the cost when bank money is used to amplify coverage.',
        description:
          'How to choose multi-currency savings insurance: USD/HKD/CNY switching rules and costs, what FX hedging really does, and the return-cost boundary of premium financing and policy collateral.',
      },
      es: {
        nav: 'Pólizas multidivisa',
        title: 'Cómo elegir un seguro de ahorro multidivisa: conversión de moneda, cobertura cambiaria y financiación de primas',
        subtitle: 'Tema de producto · Multidivisa · Financiación de primas',
        intro:
          'Una misma póliza de Hong Kong puede mantener dólares, dólares de Hong Kong y renminbi, y cambiar de divisa años después: esa es la estructura central del ahorro asegurado multidivisa y la que el discurso comercial despacha con más ligereza. Este tema separa dos decisiones que suelen ir juntas: elegir divisa y añadir apalancamiento. Explica las reglas y el coste de la conversión, qué cubre realmente la cobertura cambiaria, y cómo cambian la rentabilidad y el coste cuando la financiación de primas y la prenda de la póliza amplían el capital con dinero del banco.',
        description:
          'Cómo elegir un seguro de ahorro multidivisa: reglas y costes de conversión entre USD, HKD y CNY, el alcance real de la cobertura cambiaria y los límites de la financiación de primas.',
      },
      ar: {
        nav: 'وثائق الادخار متعددة العملات',
        title: 'اختيار وثيقة ادخار متعددة العملات: تحويل العملة والتحوط الصرفي وتمويل الأقساط',
        subtitle: 'موضوع المنتج · تعدد العملات · تمويل الأقساط',
        intro:
          'أن تحتفظ وثيقة واحدة في هونغ كونغ بالدولار الأمريكي ودولار هونغ كونغ واليوان، ثم تبدّل عملتها بعد سنوات، هو جوهر بنية الادخار التأميني متعدد العملات، وهو أيضاً ما يمرّ عليه الخطاب البيعي مروراً خفيفاً. يفصل هذا الموضوع بين قرارين كثيراً ما يُجمعان: اختيار العملة، وإضافة الرافعة. ويشرح قواعد تحويل العملة وكلفته، وما الذي يحوطه التحوط الصرفي فعلاً، وكيف يتغيّر كل من العائد والكلفة حين يضخّم تمويل الأقساط ورهن الوثيقة مبلغ التأمين بأموال البنك.',
        description:
          'كيف تختار وثيقة ادخار متعددة العملات: قواعد التحويل بين الدولار الأمريكي ودولار هونغ كونغ واليوان وكلفته، والأثر الحقيقي للتحوط الصرفي، وحدود تمويل الأقساط ورهن الوثيقة.',
      },
    },
    'us-stock': {
      zh: {
        nav: '美股观察',
        title: '美股为什么涨个不停？从财富迁徙、刚性泡沫到全天候交易的底层逻辑',
        subtitle: '美股专题 · 财富迁徙 · 流动性争夺',
        intro:
          '为什么美股一次次“该跌不跌”、还屡创新高？美国家庭的财富早已从“砖头”迁到“股权”，美股背后是一套自我强化的利益闭环，而全天候交易正在把它变成一台全球抽水机。本专题用四篇文章，从财富形态的百年迁徙、托举美股的四方力量、1970 年代的金融化转折，一直讲到每天 23 小时交易的阳谋，帮你看清这场全球流动性争夺战，以及普通人该怎么安放自己的钱。',
        description:
          '美股为什么涨个不停：财富形态的百年迁徙、刚性泡沫背后的四方利益闭环、1970年代的金融化转折，以及全天候交易下的全球流动性争夺——四篇讲清美股底层逻辑与普通人应对之道。',
      },
      en: {
        nav: 'US Stocks Watch',
        title: 'Why Do US Stocks Keep Rising? From Wealth Migration to the Rigid Bubble and Around-the-Clock Trading',
        subtitle: 'US Stocks Topic · Wealth Migration · Liquidity Battle',
        intro:
          'Why do US stocks keep shrugging off every "should-fall" moment and making new highs? American household wealth has long migrated from bricks to equities, and behind the market sits a self-reinforcing loop of interest — while around-the-clock trading is turning it into a global pump. In four articles, this topic walks from the century-long migration of wealth, through the four forces propping up the market and the financialization turn of the 1970s, to the stratagem of 23-hour trading — so you can see this global liquidity battle clearly and decide how to place your own money.',
        description:
          'Why US stocks keep rising: the century-long migration of wealth, the four-way interest loop behind the rigid bubble, the 1970s financialization turn, and the global liquidity battle of around-the-clock trading.',
      },
      es: {
        nav: 'Observatorio de EE. UU.',
        title: '¿Por qué no dejan de subir las bolsas de EE. UU.? De la migración de la riqueza a la burbuja rígida y el mercado 24 horas',
        subtitle: 'Tema de bolsa · Migración de la riqueza · Pugna por la liquidez',
        intro:
          '¿Por qué la bolsa estadounidense esquiva una y otra vez cada «debería caer» y sigue marcando máximos? La riqueza de los hogares ha migrado del ladrillo a la acción, detrás del mercado hay un círculo de intereses que se refuerza a sí mismo, y la negociación continua lo está convirtiendo en una bomba global. En cuatro artículos, este tema recorre la migración secular de la riqueza, las cuatro fuerzas que sostienen el mercado, el giro financiero de los años setenta y la estratagema del mercado de 23 horas — para que entiendas esta pugna global por la liquidez y decidas cómo colocar tu dinero.',
        description:
          'Por qué suben las bolsas de EE. UU.: la migración secular de la riqueza, el círculo de intereses detrás de la burbuja rígida, el giro financiero de los años setenta y la pugna global por la liquidez del mercado continuo.',
      },
      ar: {
        nav: 'مراقبة الأسهم الأمريكية',
        title: 'لماذا تستمر الأسهم الأمريكية في الصعود؟ من هجرة الثروة إلى الفقاعة الصلبة والتداول على مدار الساعة',
        subtitle: 'موضوع الأسهم الأمريكية · هجرة الثروة · صراع السيولة',
        intro:
          'لماذا تتجاوز الأسهم الأمريكية كل «لحظة يفترض أن تهبط فيها» وتسجّل قمماً جديدة؟ لقد هاجرت ثروة العائلات من العقار إلى الأسهم، وخلف السوق حلقة مصالح تعزّز نفسها، بينما يحوّلها التداول المستمر إلى مضخة عالمية. في أربع مقالات، ينتقل هذا الموضوع من الهجرة المئوية للثروة، عبر القوى الأربع التي تسند السوق ومنعطف التمويل في سبعينيات القرن العشرين، إلى حيلة التداول 23 ساعة — لتفهم هذا الصراع العالمي على السيولة وتقرر كيف توظّف أموالك.',
        description:
          'لماذا تصعد الأسهم الأمريكية: الهجرة المئوية للثروة، حلقة المصالح خلف الفقاعة الصلبة، منعطف التمويل في السبعينيات، والصراع العالمي على السيولة في التداول المستمر.',
      },
    },
  };
  const entry = table[id];
  if (!entry) {
    // 未配置文案的主题：回退到首个已配置主题的文案，避免构建崩溃
    return (Object.values(table)[0].en ?? Object.values(table)[0].zh) as TopicCopy;
  }
  const resolved: Lang = entry[lang] ? lang : entry.en ? 'en' : 'zh';
  const copy = entry[lang] ?? entry.en ?? entry.zh ?? (Object.values(table)[0].en as TopicCopy);
  return {
    ...copy,
    body: TOPIC_BODY[id]?.[resolved] ?? TOPIC_BODY[id]?.en ?? TOPIC_BODY[id]?.zh,
  };
}

/** 主题页 URL 路径（裸路径，由 withLang 补语言前缀），如 /gold-storage */
export const topicToPath = (id: string): string => `/${id}`;

/**
 * 兄弟专题：同板块或共享文章的其他主题页。
 * 用于专题页底部回链，形成「专题 ↔ 文章 ↔ 板块」的闭环权重传递。
 * 规则：先按共享文章数排序，再补同板块的专题；最多 3 个。
 */
export function relatedTopics(id: string, limit = 3): TopicPage[] {
  const self = getTopicPage(id);
  if (!self) return [];
  const selfIds = new Set(self.articleIds);
  const scored = TOPIC_PAGES.filter((t) => t.id !== id)
    .map((t) => ({
      topic: t,
      shared: t.articleIds.filter((a) => selfIds.has(a)).length,
      sameSection: t.section === self.section,
    }))
    .filter((x) => x.shared > 0 || x.sameSection)
    .sort((a, b) => b.shared - a.shared || Number(b.sameSection) - Number(a.sameSection));
  return scored.slice(0, limit).map((x) => x.topic);
}

/** 收录了指定文章 id 的专题页（文章页反查用，与 seo.ts 共用同一数据源）。 */
export function topicsForArticle(articleId: string): TopicPage[] {
  return TOPIC_PAGES.filter((tp) => tp.articleIds.includes(articleId));
}
