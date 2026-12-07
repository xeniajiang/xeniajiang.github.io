export type NavigationItem = {
  label: string;
  href: string;
};

export type ThemeId =
  | "embodiment"
  | "classification-gender-reading"
  | "identity-non-recognition"
  | "queer-affect"
  | "measurement"
  | "intimacy"
  | "communities-institutions"
  | "computational-methods"
  | "trans-health";

export type ResearchProject = {
  id?: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  themes?: readonly ThemeId[];
};

export type ConferenceItem = {
  number: string;
  projectTitle: string;
  conference: string;
  date: string;
  location: string;
  status: string;
};

export type GameDesignItem = {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type ResearchAgenda = {
  id?: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  href: string;
  themes?: readonly ThemeId[];
};

export type SelectedWritingItem = {
  id: string;
  order: number;
  titleZh: string;
  subtitleZh: string;
  titleEn: string;
  subtitleEn: string;
  date: string;
  originalUrl: string;
  translationUrl: string;
  themes: readonly ThemeId[];
};

export type DialogueItem = {
  author: string;
  year?: string;
  title: string;
  href?: string;
};

export const themeOptions = [
  { id: "embodiment", label: "Embodiment" },
  {
    id: "classification-gender-reading",
    label: "Classification & Gender Reading",
  },
  {
    id: "identity-non-recognition",
    label: "Identity & (Non-)Recognition",
  },
  {
    id: "queer-affect",
    label: "Queer Affect",
  },
  { id: "measurement", label: "Measurement" },
  { id: "intimacy", label: "Intimacy" },
  {
    id: "communities-institutions",
    label: "Communities & Institutions",
  },
  { id: "computational-methods", label: "Computational Methods" },
  { id: "trans-health", label: "Trans Health & Minority Stress" },
] satisfies ReadonlyArray<{ id: ThemeId; label: string }>;

export const researchThemeAnnotations = {
  "re-situating-gender-nonconformity": [
    "measurement",
    "classification-gender-reading",
    "trans-health",
  ],
  "uneven-diffusion-of-queer-identity": [
    "classification-gender-reading",
    "identity-non-recognition",
    "communities-institutions",
    "computational-methods",
  ],
  "minority-stress-pathways": [
    "communities-institutions",
    "trans-health",
  ],
  "transgender-height": [
    "embodiment",
    "classification-gender-reading",
    "trans-health",
  ],
  "contained-gender-transgression": [
    "embodiment",
    "classification-gender-reading",
    "communities-institutions",
    "queer-affect",
  ],
  "asexuality-and-qpr": [
    "intimacy",
    "identity-non-recognition",
    "communities-institutions",
  ],
} satisfies Record<string, readonly ThemeId[]>;

export const researchAgendaThemeAnnotations = {
  "sizing-gender": [
    "embodiment",
    "classification-gender-reading",
    "measurement",
    "communities-institutions",
    "computational-methods",
  ],
  "queer-shame-temporal-rupture": [
    "queer-affect",
    "classification-gender-reading",
    "identity-non-recognition",
  ],
} satisfies Record<string, readonly ThemeId[]>;

export const writingThemeAnnotations = {
  "masculinist-feminism": [
    "communities-institutions",
    "queer-affect",
    "identity-non-recognition",
  ],
  "layers-of-gender": [
    "embodiment",
    "classification-gender-reading",
    "identity-non-recognition",
  ],
  "xingzhi-translation": [
    "classification-gender-reading",
    "measurement",
    "communities-institutions",
  ],
  "body-theory-toolbox": [
    "embodiment",
    "classification-gender-reading",
  ],
  "nanniang-no-future": [
    "classification-gender-reading",
    "identity-non-recognition",
    "communities-institutions",
    "queer-affect",
  ],
  "dress-gender-reading": [
    "classification-gender-reading",
    "embodiment",
    "measurement",
    "computational-methods",
  ],
  "makeup-and-norms": [
    "embodiment",
    "queer-affect",
    "classification-gender-reading",
  ],
  "between-silence-and-silence": [
    "intimacy",
    "communities-institutions",
    "identity-non-recognition",
  ],
  "tefu-temple": [
    "communities-institutions",
    "identity-non-recognition",
    "queer-affect",
  ],
  "trans-disqualified": [
    "queer-affect",
    "identity-non-recognition",
    "communities-institutions",
  ],
  "imagined-bad-money": [
    "communities-institutions",
    "classification-gender-reading",
    "identity-non-recognition",
  ],
} satisfies Record<string, readonly ThemeId[]>;

export const selectedWriting = [
  {
    id: "masculinist-feminism",
    order: 1,
    titleZh: "我们为何警惕“阳刚女性主义”",
    subtitleZh: "兼论 bottom shame 与厌跨女症",
    titleEn: "Why We Should Be Wary of “Masculine Feminism”",
    subtitleEn: "On Bottom Shame and Transmisogyny",
    date: "2026-02-23",
    originalUrl: "https://mp.weixin.qq.com/s/efeeKpUxsxD24Ets5wddSQ",
    translationUrl: "/writing/masculine-feminism/",
    themes: writingThemeAnnotations["masculinist-feminism"],
  },
  {
    id: "layers-of-gender",
    order: 2,
    titleZh: "“性别”究竟有多少层？",
    subtitleZh: "一份关于自我性别理解的概念清单",
    titleEn: "How Many Layers Does “Gender” Have?",
    subtitleEn: "A Conceptual Map of How We Understand Our Own Gender",
    date: "2026-04-24",
    originalUrl: "https://mp.weixin.qq.com/s/0mUAvZp9hxnL3nmmcJagMQ",
    translationUrl: "/writing/layers-of-gender/",
    themes: writingThemeAnnotations["layers-of-gender"],
  },
  {
    id: "xingzhi-translation",
    order: 3,
    titleZh: "一指定终身",
    subtitleZh: "将 sex 翻译为“性指”的提案",
    titleEn: "A Finger Points, a Life Assigned",
    subtitleEn: "A Proposal to Translate Sex as 性指 (xingzhi)",
    date: "2026-03-26",
    originalUrl: "https://mp.weixin.qq.com/s/wq1N3huaRgBDR4NwkSzpNQ",
    translationUrl: "/writing/xingzhi-translation/",
    themes: writingThemeAnnotations["xingzhi-translation"],
  },
  {
    id: "body-theory-toolbox",
    order: 4,
    titleZh: "身体理论工具箱·导言",
    subtitleZh: "重绘跨儿身体的感受地图",
    titleEn: "The Body Theory Toolbox: An Introduction",
    subtitleEn: "Remapping the Felt Topography of Trans Embodiment",
    date: "2026-04-16",
    originalUrl: "https://mp.weixin.qq.com/s/JLCvxTjsw97JGnNL2D1RXw",
    translationUrl: "/writing/body-theory-toolbox/",
    themes: writingThemeAnnotations["body-theory-toolbox"],
  },
  {
    id: "nanniang-no-future",
    order: 5,
    titleZh: "生活在别处？",
    subtitleZh: "“男娘”、无未来与人类学",
    titleEn: "Life Is Elsewhere?",
    subtitleEn: "Nanniang, No Future, and Anthropology",
    date: "2026-05-01",
    originalUrl: "https://mp.weixin.qq.com/s/jUZKmnDM1LbA8XDARwvSJQ",
    translationUrl: "/writing/nanniang-no-future/",
    themes: writingThemeAnnotations["nanniang-no-future"],
  },
  {
    id: "dress-gender-reading",
    order: 6,
    titleZh: "一条裙子改变了什么？",
    subtitleZh: "我们用机器学习拆解了“性别读取”的黑盒",
    titleEn: "What Difference Can a Dress Make?",
    subtitleEn:
      "Using Machine Learning to Open the Black Box of Gender Reading",
    date: "2026-05-14",
    originalUrl: "https://mp.weixin.qq.com/s/m2A8eVORHzrPogIxtQDSXA",
    translationUrl: "/writing/dress-gender-reading/",
    themes: writingThemeAnnotations["dress-gender-reading"],
  },
  {
    id: "makeup-and-norms",
    order: 7,
    titleZh: "我想化妆，但这不够“进步”",
    subtitleZh: "欲望为何会朝向规范",
    titleEn: "I Want to Wear Makeup, but Wanting It Is Not “Progressive”",
    subtitleEn: "Why Desire Turns Toward Norms",
    date: "2026-07-04",
    originalUrl: "https://mp.weixin.qq.com/s/-npogEdhqp4Mkzccl-Qabg",
    translationUrl: "/writing/makeup-and-norms/",
    themes: writingThemeAnnotations["makeup-and-norms"],
  },
  {
    id: "between-silence-and-silence",
    order: 9,
    titleZh: "在沉默与沉默之间",
    subtitleZh: "《上海拉拉》中的女性同志主体与微观抵抗",
    titleEn: "Between Silence and Silence",
    subtitleEn: "Lesbian Subjectivity and Micro-Resistance in Shanghai Lalas",
    date: "2026-04-26",
    originalUrl: "https://mp.weixin.qq.com/s/gIy7TLuqWu5-vKh0g8wsZg",
    translationUrl: "/writing/between-silence-and-silence/",
    themes: writingThemeAnnotations["between-silence-and-silence"],
  },
  {
    id: "tefu-temple",
    order: 8,
    titleZh: "“纯虚构”文学",
    subtitleZh: "一位跨女来到特福（TERF）殿前",
    titleEn: "A Work of “Pure Fiction”",
    subtitleEn: "A Trans Woman at the Gates of the Temple of TERF",
    date: "2026-04-21",
    originalUrl: "https://mp.weixin.qq.com/s/lJuIK8ucnhH9rDa0pik7bg",
    translationUrl: "/writing/tefu-temple/",
    themes: writingThemeAnnotations["tefu-temple"],
  },
  {
    id: "trans-disqualified",
    order: 10,
    titleZh: "跨儿“失格”",
    subtitleZh: "身为跨儿，我很抱歉",
    titleEn: "No Longer Hu(Wo)man",
    subtitleEn: "I’m Sorry for Being Trans",
    date: "2025-12-28",
    originalUrl: "https://mp.weixin.qq.com/s/sK1HsZ5JItgEWGuRiF8AWA",
    translationUrl: "/writing/trans-disqualified/",
    themes: writingThemeAnnotations["trans-disqualified"],
  },
  {
    id: "imagined-bad-money",
    order: 11,
    titleZh: "想象中的“劣币”",
    subtitleZh: "排跨话语、“过度女性化”指控与柠檬市场逻辑",
    titleEn: "The Imagined Sour Lemon",
    subtitleEn:
      "Trans-Exclusionary Discourse, Accusations of “Hyper-Femininity,” and the Logic of the Market for Lemons",
    date: "2026-01-23",
    originalUrl: "https://mp.weixin.qq.com/s/Y0_Z-XT-DYUoDGj_EvdBVA",
    translationUrl: "/writing/imagined-bad-money/",
    themes: writingThemeAnnotations["imagined-bad-money"],
  },
] satisfies SelectedWritingItem[];

export const contact = {
  email: "xxa.xenia@gmail.com",
  orcid: "https://orcid.org/0009-0002-0618-451X",
  linkedin: "https://www.linkedin.com/in/xenia-jiang/",
  googleScholar: "https://scholar.google.com/citations?hl=zh-CN&user=oGZ0-6oAAAAJ",
  witchTideUrl: selectedWriting[0].originalUrl,
} as const;

export const siteContent = {
  site: {
    locale: "en",
    homeHref: "/",
    metadata: {
      defaultTitle: "Xenia Jiang — Academic Homepage",
      titleTemplate: "%s — Xenia Jiang",
      description: "The academic homepage of Xenia Jiang.",
    },
    homeMetadata: {
      title: "Xenia Jiang 姜浸月 | Sociology and Gender Research | 巫语潮信",
      description:
        "Xenia Jiang (姜浸月) is a sociology and gender researcher at Peking University and the independent writer behind WitchTide (巫语潮信).",
      profileDescription:
        "Xenia Jiang (姜浸月) is a sociology and gender researcher at Peking University and the independent writer behind WitchTide (巫语潮信).",
      url: "https://xeniajiang.github.io/",
      image: "https://xeniajiang.github.io/images/portrait.png",
      siteName: "Xenia Jiang",
      alternateNames: [
        "Xenia Jiang Academic Homepage",
        "WitchTide",
        "巫语潮信",
      ],
    },
    profileMetadata: {
      title:
        "Xenia Jiang (姜浸月) — Sociology & Gender Research",
      description:
        "Xenia Jiang (姜浸月) is a sociology and gender researcher at Peking University and the writer behind WitchTide (巫语潮信), working on gender classification, embodiment, queer identity, minority stress, and trans health.",
      url: "https://xeniajiang.github.io/writing/xenia-jiang/",
    },
  },
  person: {
    englishName: "Xenia Jiang",
    chineseName: "姜浸月",
    nameSeparator: "/",
    role: "Sociology and Gender Researcher",
    institution: "Peking University",
    introduction: [
      "Xenia Jiang is a researcher in sociology and gender studies at Peking University. Her work focuses on middle-range mechanisms related to embodied gender expression, gender reading, classification, and minority stress. She is especially concerned with the social settings of identity adoption and (non-)recognition, tracing the gendered social processes and institutions through which identities are formed. Her current research concerns the lived experiences of transgender, gender-nonconforming, and asexual people.",
      "Trained in statistics, she often uses large-scale social surveys to investigate concrete problems of gender measurement. She challenges cisnormative assumptions built into survey questions and develops interactionist reconstructions of measurement. At the same time, she engages closely with the lived experiences of queer people and cross-dressers in China, examining how their encounters with classification systems are embedded in broader social mechanisms.",
      "Her research agenda places body sizing, queer shame, queer identity adoption, nonstandard intimacy, and gender nonconformity within the tension between classification and counter-classification. With an anthropological orientation, she observes possible forms of queer life in the Global South beyond identity recognition. She is currently exploring how computational social science methods, including agent-based modeling and natural language processing, can support the deeper unfolding of these questions.",
      "As a Chinese-language public writer, Xenia publishes independently on WeChat through *WitchTide* (巫语潮信). Her writing begins with experiences in transgender and queer life that remain poorly understood or lack stable names, moving between personal narrative, social theory, empirical research, and community politics. Her interlocutors include Hil Malatino, Elizabeth Grosz, Joan Acker, and Sara Ahmed, whose writings she translates and critically reinterprets in relation to embodied experience, shame and desire, identity formation, and practices of boundary-making and exclusion within Chinese queer communities. She also translates methodological questions in survey measurement, machine learning, and health research into terms that can enter public debate. Through this work, she develops new conceptual language, including her proposal to translate *sex* as “性指” and an embodied model of gender stratification, to examine how norms work through bodies, intimate relationships, and community life, and how queer subjects feel, negotiate, and act within these structures.",
    ],
    portrait: "/images/portrait.png",
    portraitAlt: "Portrait of Xenia Jiang",
    profileHref: "/writing/xenia-jiang/",
  },
  navigation: [
    { label: "Research", href: "#research" },
    { label: "Writing", href: "#writing" },
    { label: "Education · Contact", href: "#background" },
  ] satisfies NavigationItem[],
  accessibility: {
    homeLabel: "Xenia Jiang home",
    primaryNavigationLabel: "Primary navigation",
    mobileNavigationLabel: "Mobile navigation",
  },
  interface: {
    menuOpenLabel: "Close",
    menuClosedLabel: "Menu",
    researchHeading: "Research",
    conferencesHeading: "Conferences",
    researchAgendasHeading: "Research Agendas",
    gameDesignHeading: "Game Design",
    translationBackLabel: "← Selected Writing",
    translationForthcomingLabel: "English translation forthcoming.",
  },
  home: {
    introduction: [
      "Xenia Jiang is a researcher in sociology and gender studies at Peking University. Her work focuses on middle-range mechanisms related to embodied gender expression, gender reading, classification, and minority stress. She is especially concerned with the social settings of identity adoption and (non-)recognition, tracing the gendered social processes and institutions through which identities are formed. Her current research concerns the lived experiences of transgender, gender-nonconforming, and asexual people.",
      "Trained in statistics, she often uses large-scale social surveys to investigate concrete problems of gender measurement. She challenges cisnormative assumptions built into survey questions and develops interactionist reconstructions of measurement. At the same time, she engages closely with the lived experiences of queer people and cross-dressers in China, examining how their encounters with classification systems are embedded in broader social mechanisms.",
    ],
    publicWriterIntroduction:
      "As a Chinese-language public writer, Xenia publishes independently on WeChat through *WitchTide* (巫语潮信).",
  },
  profilePage: {
    kicker: "Research Profile",
    homeLabel: "← Home",
    biography: [
      "Xenia Jiang is a researcher in sociology and gender studies at Peking University. Her work focuses on middle-range mechanisms related to embodied gender expression, gender reading, classification, and minority stress. She is especially concerned with the social settings of identity adoption and (non-)recognition, tracing the gendered social processes and institutions through which identities are formed. Her current research concerns the lived experiences of transgender, gender-nonconforming, and asexual people.",
      "Trained in statistics at Fudan University, she often uses large-scale social surveys to investigate concrete problems of gender measurement. She challenges cisnormative assumptions built into survey questions and develops interactionist reconstructions of measurement. At the same time, she engages closely with the lived experiences of queer people and cross-dressers in China, examining how their encounters with classification systems are embedded in broader social mechanisms.",
    ],
    researchHeading: "Research",
    writingHeading: "Selected Writing",
    researchOverviewLead:
      "This page provides a concise overview of current research.",
    researchOverviewLabel: "explore the full research section →",
    researchOverviewHref: "/#research",
    writingOverviewLead: "This page highlights selected essays.",
    writingOverviewLabel: "Browse the complete writing archive →",
    writingOverviewHref: "/#writing",
  },
  research: [
    {
      id: "re-situating-gender-nonconformity",
      number: "01",
      title: "Same Expression, Opposite Associations",
      subtitle:
        "Queering the Measurement of Gender Nonconformity",
      description:
        "Using TransPop, a national probability sample of 274 U.S. transgender and nonbinary adults, this study compares assigned-reference and perceived-reference measures of gender nonconformity. The same expression data produce opposite associations with nonaffirmation and well-being depending on the gender reference point used, showing that gender nonconformity is relational rather than a fixed attribute of expression. The study argues that queer quantitative measurement should treat the reference relation as part of the construct instead of allowing assigned status to perform the classificatory work in advance.",
      href: "#research-situated-gender-nonconformity",
      themes:
        researchThemeAnnotations["re-situating-gender-nonconformity"],
    },
    {
      id: "uneven-diffusion-of-queer-identity",
      number: "02",
      title: "The Uneven Diffusion of Queer Identity",
      subtitle:
        "Gendered Adoption and LGBTQ Organizational Discourse across Europe",
      description:
        "Who adopts queer as an identity, and under what social and institutional conditions does it spread? The project treats queer identification as a layered self-classification adopted unevenly across specific gender–sexuality positions, rather than as a uniform umbrella identity. Across 30 European countries, it traces durable gendered differences in adoption and investigates how queer language becomes embedded in the definitions and everyday functions of LGBTQ organizations.",
      href: "#research-queer-identification-across-europe",
      themes:
        researchThemeAnnotations["uneven-diffusion-of-queer-identity"],
    },
    {
      id: "minority-stress-pathways",
      number: "03",
      title: "Minority Stress Pathways and Transgender Mental Health Outcomes",
      subtitle:
        "A National Survey of Transgender and Gender-Diverse Individuals in China",
      description:
        "Based on the 2021 National Transgender Health Survey in China, covering 7,625 transgender and gender-diverse respondents nationwide, this study examines how the Minority Stress Model travels beyond the North American and European settings in which it was largely developed. Structural equation modeling, Bayesian causal network analysis, and outcome-specific regression models are combined to map the pathways linking minority stress, protective resources, and mental health within China’s sociocultural and institutional context.",
      href: "#research-china-trans-survey-2021",
      themes: researchThemeAnnotations["minority-stress-pathways"],
    },
    {
      id: "transgender-height",
      number: "04",
      title: "The Social Weight of Height",
      subtitle:
        "Gender Recognition and Hormone Use among Transgender People in China",
      description:
        "Using China’s 2021 cross-sectional transgender health survey, this study examines how height relates to everyday gender recognition, hormone use, healthcare encounters, and anxiety among 4,297 respondents with male or female primary gender identities. Greater relative height is associated with less nonaffirmation and fewer gender-expression constraints among trans men; among trans women, it is associated with lower hormone use, more reported discouragement from healthcare professionals, and higher anxiety. The findings show how bodily characteristics acquire gendered meanings in interaction and care, extending Global South transgender health research beyond psychological well-being alone.",
      href: "#research-trans-height",
      themes: researchThemeAnnotations["transgender-height"],
    },
    {
      id: "contained-gender-transgression",
      number: "05",
      title: "Contained Gender Transgression",
      subtitle:
        "Hanfu Cross-dressing and Queer Shame at Historical Sites of Luoyang",
      description:
        "How can a gender-transgressive body become temporarily legitimate without becoming socially livable? Drawing on ethnographic research in Luoyang’s Hanfu tourism economy, this study examines how cross-gender styling is contained within spatial, temporal, and aesthetic boundaries. Gender transgression becomes tolerable when it is framed as temporary, visual, and consumable, suspending queer shame within the scene while allowing it to return once the body re-enters everyday life.",
      href: "#research-contained-gender-transgression-in-luoyang",
      themes:
        researchThemeAnnotations["contained-gender-transgression"],
    },
    {
      id: "asexuality-and-qpr",
      number: "06",
      title: "Naming and Negotiating Intimacy",
      subtitle:
        "Queerplatonic Relationships in Mainland China",
      description:
        "Drawing on semi-structured interviews with 11 people on the asexual spectrum, this study examines how QPR concepts are interpreted, adopted, and negotiated in mainland China. Participants use relational labels flexibly to reinterpret past experiences, assemble intimate arrangements beyond fixed friendship–romance distinctions, and imagine futures outside marriage-centered timelines. Across familial, communal, and institutional settings, they use selective disclosure and context-specific descriptions to seek recognition, care, and mutual support while queer communities both enable and regulate these possibilities.",
      href: "#research-queerplatonic-relationships-and-asexual-intimacy",
      themes: researchThemeAnnotations["asexuality-and-qpr"],
    },
  ] satisfies ResearchProject[],
  conferences: [
    {
      number: "01",
      projectTitle:
        "Minority Stress Pathways and Transgender Mental Health Outcomes",
      conference: "WPATH Scientific Symposium 2026",
      date: "November 7–12, 2026",
      location: "Mexico City, Mexico",
      status: "Oral presentation",
    },
    {
      number: "02",
      projectTitle: "Contained Gender Transgression",
      conference: "American Anthropological Association Annual Meeting 2026",
      date: "November 18–22, 2026",
      location: "St. Louis, Missouri, USA",
      status: "Oral presentation",
    },
    {
      number: "03",
      projectTitle: "Naming and Negotiating Intimacy",
      conference: "International Conference on Gender and Sexuality 2026",
      date: "December 1–2, 2026",
      location: "Hong Kong Baptist University, Hong Kong",
      status: "Oral presentation",
    },
    {
      number: "04",
      projectTitle: "Same Expression, Opposite Associations",
      conference: "XXI ISA World Congress of Sociology",
      date: "July 4–10, 2027",
      location: "Gwangju, Republic of Korea",
      status: "Accepted for oral presentation",
    },
    {
      number: "05",
      projectTitle: "The Social Weight of Height",
      conference: "XXI ISA World Congress of Sociology",
      date: "July 4–10, 2027",
      location: "Gwangju, Republic of Korea",
      status: "Accepted for oral presentation",
    },
  ] satisfies ConferenceItem[],
  researchAgendas: [
    {
      id: "sizing-gender",
      number: "01",
      title: "Sizing Gender",
      subtitle: "Bodily Classification and Discipline in Shoe Size Systems",
      description:
        "What happens when bodily measurements are translated into gendered numbers? This agenda examines shoe sizing as an infrastructure of classification that assigns different numerical meanings to comparable bodies and leaves some bodies between institutional categories. It connects the design of size charts and anthropometric knowledge to the everyday size labor through which transgender women and larger-bodied women search for wearable, intelligible, and socially acceptable forms.",
      href: "#agenda-sizing-gender",
      themes: researchAgendaThemeAnnotations["sizing-gender"],
    },
    {
      id: "queer-shame-temporal-rupture",
      number: "02",
      title: "Queer Shame and the Tyranny of Temporal Rupture",
      description:
        "Queer shame does more than diminish the present self. It can reorganize the past as evidence of failure and narrow the future into anticipation, correction, or escape. This agenda examines how classificatory power enters queer temporal experience, and how the resulting breaks in personal continuity are recoded as individual psychological vulnerability. It also asks how queer subjects rebuild limited forms of narrative continuity and temporal sovereignty without pretending that shame or structural pressure has disappeared.",
      href: "#agenda-queer-shame",
      themes:
        researchAgendaThemeAnnotations["queer-shame-temporal-rupture"],
    },
  ] satisfies ResearchAgenda[],
  themeOptions,
  selectedWriting,
  gameDesign: [
    {
      id: "dress-up",
      title: "dress-up!",
      titleZh: "酷酷衣柜",
      description:
        "dress-up! explores the pleasures and frictions of becoming legible to others. Clothing, pronouns, desire, and recognition do not always align, and every encounter can affirm, unsettle, or remake a public identity.",
      href: "https://dress-up.witchtide.workers.dev/",
      image: "/images/game-design/dress-up.webp?v=2026-11-02-2",
      imageAlt:
        "dress-up! card game arranged on a dark tabletop with colorful clothing cards and tokens",
    },
    {
      id: "redoing-gender",
      title: "Redoing Gender",
      titleZh: "衣言未定",
      description:
        "Who gets to decide what counts as womenswear, menswear, or gender-neutral dress? Redoing Gender treats the wardrobe as a contested social world, where categories take hold, shift, and sometimes come apart.",
      href: "https://redoing-gender.pages.dev/",
      image: "/images/game-design/redoing-render.webp?v=2026-11-02-2",
      imageAlt:
        "Redoing Gender tabletop prototype with garment cards, category cards, score tracks, and game tokens",
    },
  ] satisfies GameDesignItem[],
  dialoguesAndTranslations: [
    {
      author: "Joan Acker",
      year: "1992",
      title: "性别研究的转向：从角色到制度",
    },
    {
      author: "Leslie McCall",
      year: "2005",
      title: "“交叉性”视角如何处理复杂议题？",
    },
    {
      author: "Sara Ahmed",
      title: "酷儿定向的现象学",
    },
  ] satisfies DialogueItem[],
  background: {
    heading: "Background",
    educationHeading: "Education",
    education: [
      {
        primary: "Peking University",
        details: [
          "Graduate Student · Trained in Sociology and Gender Studies",
        ],
      },
      {
        primary: "Fudan University",
        details: ["B.S. in Statistics"],
      },
      {
        primary: "University of California, Berkeley",
        details: ["Exchange Student"],
      },
    ],
    contactHeading: "Contact",
    contactItems: [
      {
        label: "Email",
        value: contact.email,
        href: `mailto:${contact.email}`,
      },
      { label: "ORCID", value: "0009-0002-0618-451X", href: contact.orcid },
      {
        label: "Google Scholar",
        value: "Xenia Jiang",
        href: contact.googleScholar,
      },
      {
        label: "LinkedIn",
        value: "Xenia Jiang",
        href: contact.linkedin,
      },
      {
        label: "WeChat Platform",
        value: "WitchTide",
        detail: "巫语潮信",
        href: contact.witchTideUrl,
      },
    ],
  },
  cvPage: {
    kicker: "Curriculum Vitae",
    title: "CV to be provided",
    body: "[CV CONTENT OR FILE TO BE PROVIDED BY XENIA]",
    returnLabel: "Return home",
    returnHref: "/",
  },
  externalLinks: [],
} as const;

export type SiteContent = typeof siteContent;
