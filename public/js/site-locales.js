(function () {
  const metadata = {
    home: {
      en: ['Brand & Product Designer | Claudiu Angheloni', 'Brand identity, UI/UX and product design by Claudiu Angheloni. Explore hospitality branding, digital products and design systems, and discuss your project.']
    },
    contact: {
      en: ['Contact for Branding & Product Design | Claudiu Angheloni', 'Discuss your brand identity, website or digital product with Claudiu Angheloni. Share your project, timeline and the design support you need.']
    },
    privacy: {
      en: ['Privacy Policy | Claudiu Angheloni', 'How this website handles contact information, privacy-friendly website analytics and performance measurements.']
    }
  };
  metadata.progressAndCases = { en: ['MORE CASES', 'Explore Viral Content Studio, MA WORLD and Light Mirror.'] };
  metadata.projectMmhc = { en: ['HOOOD', 'HOOOD helps creators launch their own stores, produce content with AI and source products through the Chinese supply chain.'] };
  metadata.hoood = { en: ['PSYLOS1', 'Emerging streetwear brands, from local supply to overseas customers.'] };
  // The local preview also supports the original .html bookmarks. Pages serves clean URLs.
  const useCleanUrls = location.protocol === 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  function pathFor(path) {
    const root = (path || '/').replace(/^\/index\.html$/, '/');
    return useCleanUrls ? root.replace(/\.html$/, '') : root;
  }
  function localizeLinks() {
    const paths = Object.values(window.SiteContent.routeTemplates).map(t => pathFor(t.path));
    document.querySelectorAll('a[href]').forEach(link => {
      const raw = link.getAttribute('href');
      if (!raw || raw.startsWith('#')) return;
      const url = new URL(raw, document.baseURI);
      if (url.origin !== location.origin) return;
      const clean = pathFor(url.pathname);
      if (paths.includes(clean)) link.setAttribute('href', clean + url.search + url.hash);
    });
  }
  // Keep legacy route consumers aligned with the central search metadata.
  Object.values(window.SiteContent.routeTemplates).forEach(template => {
    const values = metadata[template.route]?.en;
    if (values) [template.title, template.description] = values;
  });
  window.SiteLocales = { metadata, pathFor, localizeLinks };
})();

(function () {
  window.SiteContent.translations.zh = {
  "common": {
    "menu": "菜单",
    "menuOpen": "打开菜单",
    "menuClose": "关闭菜单",
    "home": "首页",
    "about": "关于我们",
    "portfolio": "作品展示",
    "contact": "联系我们",
    "languageSwitcher": "切换语言",
    "primaryMenu": "主菜单",
    "cornerLeft": "精益\n求精",
    "privacyLink": "隐私政策"
  },
  "hoood": { "projectFooter": "PSYLOS1" },
  "home": {
    "userDistribution": "用户分布",
    "recognitionLabel": "精选品牌",
    "recognitionFeatured": "精选作品",
    "cornerRight": "欢迎！",
    "globeHint": "拖动旋转",
    "personalConstellationLabel": "集团星轨",
    "personalConstellationKicker": "集团星轨",
    "portfolioEscHintLine1": "拖动地球旋转视角。",
    "portfolioEscHintLine2": "看看我们的用户分布在哪里。",
    "portfolioEscHintLine3": "按 ESC 返回首页。",
    "mobileProjectsKicker": "项目",
    "mobileProjectsTitle": "项目展示",
    "mobileFooterKicker": "联系",
    "mobileFooterTitle": "聊聊合作",
    "mobileFooterSocialTitle": "社交媒体",
    "portfolioProjectsIntro": "探索 AI 运营、达人店铺、跨境零售与内容制作工具。"
  },
  "contact": {
    "kicker": "很高兴收到你的消息",
    "heroLine1": "跟我们聊聊",
    "heroLine2": "你的想法！",
    "emailValue": "ysy@psylos1.com",
    "locationValue": "杭州市滨江区",
    "fieldName": "姓名",
    "fieldNamePlaceholder": "小明",
    "fieldCompany": "公司",
    "fieldCompanyPlaceholder": "HOOOD",
    "fieldEmail": "电子邮箱",
    "fieldEmailPlaceholder": "cosmictalenter@gmail.com",
    "fieldPhone": "电话",
    "fieldPhonePlaceholder": "000 000 000 000",
    "fieldMessage": "留言",
    "fieldMessagePlaceholder": "你好，\n\n想和你们聊聊下一个项目。",
    "formNote": "请简单介绍一下项目、时间安排和需要的支持。",
    "formSending": "发送中…",
    "formSuccess": "感谢来信，消息已发送。",
    "formError": "发送失败，请重试或直接发邮件给我们。",
    "formConfigError": "暂时无法在线发送，请直接发邮件给我们。",
    "formSent": "已发送",
    "send": "发送",
    "socialFacebook": "Facebook",
    "socialCta": "聊聊合作！"
  },
  "privacy": {
    "cornerPrivacy": "隐私\n政策",
    "privacyKicker": "法律声明",
    "privacyTitle": "隐私政策",
    "privacyUpdated": "最后更新于 2026 年 12 月 14 日",
    "privacyOperatedBy": "本网站的运营方为",
    "privacyIntro": "本政策说明你访问网站或通过联系表单与我们联系时，我们如何收集和使用个人信息。",
    "privacyS1Kicker": "收集",
    "privacyS2Kicker": "用途",
    "privacyS3Kicker": "法律依据",
    "privacyS4Kicker": "服务商",
    "privacyS5Kicker": "保存期限",
    "privacyS6Kicker": "你的权利",
    "privacyS7Kicker": "追踪技术",
    "privacyS8Kicker": "更新",
    "privacyS9Kicker": "联系",
    "privacyS1Title": "我们收集哪些信息",
    "privacyS1Lead": "使用联系表单时，我们可能收集以下信息：",
    "privacyS1Item1": "姓名",
    "privacyS1Item2": "电子邮箱",
    "privacyS1Item3": "留言内容",
    "privacyS1Item4": "你主动提供的其他信息",
    "privacyS1Body": "为保障网站安全和正常运行，我们也可能收集少量技术信息，包括 IP 地址、浏览器类型、设备信息及基本服务器日志。",
    "privacyS2Title": "信息用途",
    "privacyS2Lead": "你提供的信息仅用于以下目的：",
    "privacyS2Item1": "回复留言",
    "privacyS2Item2": "讨论潜在项目或合作",
    "privacyS2Item3": "介绍我们的服务",
    "privacyS2Item4": "维护网站的基本功能与安全",
    "privacyS2Body": "我们不会出于营销目的出售、出租或向第三方分享你的个人信息。",
    "privacyS3Title": "处理信息的法律依据",
    "privacyS3Body1": "我们处理表单信息是为了回复咨询，并在适用时为建立业务关系或签订合同做准备。",
    "privacyS3Body2": "为保障网站安全、性能和可靠性，我们可能基于合法利益处理技术信息。",
    "privacyS4Title": "第三方服务",
    "privacyS4Lead": "我们可能使用以下可信的第三方服务来运营和维护网站：",
    "privacyS4Item1": "Vercel（网站托管）",
    "privacyS4Item2": "Resend（表单邮件发送）",
    "privacyS4Body1": "服务商仅在提供服务所必需的范围内处理有限的信息。",
    "privacyS4Body2": "我们通过 Vercel Web Analytics 统计访问量、来源、设备类型和所在国家，并通过 Vercel Speed Insights 衡量加载和交互性能。这些工具不使用分析类 Cookie。表单内容不会发送至分析服务，统计前会移除网址中的查询参数和片段。",
    "privacyS5Title": "数据保存期限",
    "privacyS5Body1": "表单消息仅在回复咨询、跟进潜在合作和保留业务记录所合理需要的期限内保存。",
    "privacyS5Body2": "不再需要的信息将在合理期限内删除。",
    "privacyS6Title": "你的权利",
    "privacyS6Lead": "如果你位于欧盟，根据《通用数据保护条例》（GDPR），你享有以下权利：",
    "privacyS6Item1": "访问个人数据",
    "privacyS6Item2": "更正不准确的信息",
    "privacyS6Item3": "请求删除个人数据",
    "privacyS6Item4": "限制或反对处理个人数据",
    "privacyS6Item5": "请求获取个人数据副本",
    "privacyS6Body1": "如需行使上述权利，请联系：",
    "privacyS6Body2": "你也可以向当地数据保护机构投诉。",
    "privacyS7Title": "Cookie",
    "privacyS7Body1": "网站可能使用保障基本功能和安全所必需的 Cookie 或类似技术。",
    "privacyS7Body2": "邮件服务商接受表单请求后，服务器日志只记录该事件，不记录留言、姓名、邮箱或电话号码。这些记录与网站访问统计相互独立。",
    "privacyS8Title": "政策变更",
    "privacyS8Body1": "本隐私政策可能不定期更新。",
    "privacyS8Body2": "本页将始终提供最新版本。",
    "privacyS9Title": "联系我们",
    "privacyS9Body1": "如对隐私政策或个人信息的处理方式有疑问，请联系：",
    "privacyS9EmailLabel": "邮箱："
  },
  "progressAndCases": {
    "footerPage": "更多案例",
    "waitForIt": "(AI 驱动)",
    "mobileAboutTitle": "更多案例",
    "introKicker": "爆款内容工作室",
    "secondStoryKicker": "光镜",
    "introYear": "2026–",
    "introTitleLine1": "内容制作",
    "introTitleLine2": "管理平台",
    "introBody": "团队可以把收藏的帖子转化为商品推广方案。创作者能分析热门内容、排期、分派任务并快速查找商品素材，还能借助 AI 模板，把商品图制作成宣传海报和短视频。（持续更新中）"
  },
  "aiSystem": {
    "projectFooter": "全球 AI 运营",
    "projectHeroKicker": "AI 建站 / 商品上架 / 广告投放 / 店铺运营 / AI 智能体 / 创意素材 / 定价 / 活动执行 / 送检与质检报告 / 邮件营销 / 主题定制 / 策划 / 物流",
    "projectExploreLink": "浏览作品",
    "projectHeroTitleLine1": "AI 增长",
    "projectHeroTitleLine2": "引擎",
    "swagPitchKicker": "AI 电商生态",
    "swagPitchIntro": "创作者和品牌可以在同一个平台开展全球业务。AI 协助建站、选品、制作内容、投放广告、运营店铺、接待顾客和安排跨境物流。",
    "swagMobileKicker": "更多 AI 工具",
    "swagMobileIntro": "通过 AI 看板跟踪店铺表现，运行智能体工作流，提交商品送检并获取质检报告，调研新市场，通过云仓管理跨境配送。",
    "swagMobileTitleLine1": "更多 AI",
    "swagMobileTitleLine2": "运营流程",
    "projectExplorePrevious": "首页",
    "swagMobileChapter1Title": "AI\n建站与主题",
    "swagMobileChapter1Body": "用 AI 快速搭建品牌网店，选择适合的主题，打造独特的店铺风格。",
    "swagMobileChapter2Title": "AI\n图像生成",
    "swagMobileChapter2Body": "一键生成和编辑风格统一的白底商品图，从多个角度展示商品细节。",
    "swagMobileChapter3Title": "AI 上架与\n本地定价",
    "swagMobileChapter3Body": "用 AI 选品并上架，针对不同市场调整商品描述和价格。",
    "swagMobileChapter4Title": "AI\n广告投放",
    "swagMobileChapter4Body": "用 AI 规划广告活动、分配预算、制作素材和撰写文案。根据投放数据调整策略，提高转化率。",
    "swagMobileChapter5Title": "AI 邮件客服\n与营销模板",
    "swagMobileChapter5Body": "用 AI 快速回复顾客咨询，利用模板制作新品发布、购物车提醒和到货通知邮件。",
    "swagMobileChapter6Title": "AI\n图像生成",
    "swagMobileChapter6Body": "一键生成和编辑风格统一的白底商品图，从多个角度展示商品细节。"
  },
  "projectMmhc": {
    "projectFooter": "HOOOD",
    "projectHeroKicker": "AI 运营平台 / 用户体验策略 / 达人店铺推广",
    "projectHeroTitleAccent": "(AI)",
    "projectOverviewKicker": "项目概览",
    "projectOverviewLead": "HOOOD 让全球创作者拥有自己的独立店铺，用 AI 运营，直接对接中国供应商。从开店、选品、上架，到内容制作、营销和销售分析，创作者可以在一个平台完成日常工作，把内容转化为收入。",
    "projectExploreLink": "浏览作品",
    "projectHeroTitleLine1": "达人",
    "projectHeroTitleLine2": "分销",
    "projectHeroTitleLine3": "系统",
    "projectStatLabel1": "项目定位",
    "projectStatValue1": "面向全球创作者的分销系统",
    "projectStatLabel2": "口号",
    "projectStatValue2": "开自己的店，把握自己的机会。",
    "projectStatLabel3": "愿景",
    "projectStatValue3": "让创作者真正拥有自己的生意。",
    "projectDetailLabel1": "使命",
    "projectDetailValue1": "打造一个由创作者拥有的开放式人工智能平台。",
    "projectDetailLabel2": "价值观 · 大三O",
    "hooodValueTitle1": "开放的系统",
    "hooodValueCopy1": "开放的社区，\n不被中心化平台困住。",
    "hooodValueTitle2": "更多的机会",
    "hooodValueCopy2": "多一个 O，\n多一份机会。",
    "hooodValueTitle3": "属于达人的拥有权",
    "hooodValueCopy3": "店铺、用户和品牌\n都归达人自己。",
    "projectDetailLabel3": "业务范围",
    "projectDetailValue3": "独立店铺、AI 助手、图像与视频生成、智能选品和上架、运营分析、数据看板、供应链管理、全球推广和佣金结算。",
    "swagProblemHeading1": "行业现状",
    "swagProblemHeading2": "与思考",
    "swagProblemTitle": "让影响力转化为收入",
    "swagProblemBody": "创作者已拥有自己的受众。AI 能协助开店、选品、制作内容和接待顾客。随着中国供应商走向海外，创作者也能让店铺直接对接这些供应链。",
    "swagSolutionTitle": "从运营数据中发现机会",
    "swagSolutionBody": "随着更多创作者开始经营店铺，HOOOD 正在积累运营数据，从实际经营中发现新的商业机会。",
    "swagOpportunityTitle": "海外市场的机会",
    "swagOpportunityBody": "海外内容创作者仍缺少可自主运营的店铺，也难以打通销售、履约和结算流程。市场反馈将帮助团队判断这一需求的规模。",
    "swagMobileKicker": "AI 内容生成展示",
    "swagMobileIntro": "",
    "swagMobileConclusionKicker": "00",
    "swagMobileTitleLine1": "AI 生成",
    "swagMobileTitleLine2": "达人穿搭",
    "creatorCasesKicker": "案例研究",
    "creatorCasesTitleLine1": "精选达人",
    "creatorCasesTitleLine2": "案例展示",
    "projectExplorePrevious": "全球 AI 运营",
    "projectExploreNext": "PSYLOS1",
    "projectModule1TitleLine1": "HOOOD",
    "projectModule1TitleLine2": "增长计划",
    "projectModule1Item1Title": "与达人共同验证模式",
    "projectModule1Item1Body": "HOOOD 已签约并协助 100 位达人入驻。团队正与北美达人一起开展为期一个月的店铺运营测试。",
    "projectModule1Item2Title": "自动化开店与运营",
    "projectModule1Item2Body": "试点验证后，HOOOD 将进一步自动化开店和运营流程，目标是支持 500 家达人店铺。",
    "projectModule1Item3Title": "通过达人推荐扩大规模",
    "projectModule1Item3Body": "鼓励达人邀请更多创作者加入，将店铺数量拓展到 5,000 家。",
    "projectModule1Item4Title": "拓展新市场和新品类",
    "projectModule1Item4Body": "通过进入更多市场、增加商品品类，HOOOD 计划将达人店铺扩展到 50,000 家。"
  }
};
  const titles = {
  "home": [
    "COSMIK TALENTER GROUP｜品牌出海与数字体验",
    "探索全球品牌、AI 运营、达人分销与跨境零售项目。"
  ],
  "contact": [
    "联系我们",
    "与我们聊聊项目和合作。"
  ],
  "privacy": [
    "隐私政策",
    "了解网站如何处理个人信息。"
  ],
  "aiSystem": [
    "全球 AI 运营",
    "用 AI 管理店铺、商品与广告投放。"
  ],
  "projectMmhc": [
    "HOOOD｜达人分销系统",
    "为全球创作者提供独立店铺、AI 运营和中国供应链服务。"
  ],
  "hoood": [
    "PSYLOS1｜全球潮流服饰平台",
    "帮助新锐潮牌进入海外市场。"
  ],
  "progressAndCases": [
    "更多案例",
    "探索爆款内容工作室、MA WORLD 与光镜。"
  ]
};
  const labels = new Map(Object.entries({
  "Independent retail / Supply chain / Overseas marketing": "独立零售 / 供应链 / 海外营销",
  "GLOBAL": "全球",
  "STREETWEAR": "潮流服饰",
  "PLATFORM": "平台",
  "User Voting >": "用户投票 >",
  "HOOD: From Content to Purchase >": "HOOD：从内容到购买 >",
  "Overview": "项目概览",
  "PSYLOS1 helps emerging streetwear brands enter overseas markets. It starts with a signature piece and works with local creators and media to show how people wear it. Shoppers can buy the piece through the PSYLOS1 store, while wholesale partners bring it to local retailers.": "PSYLOS1 帮助新锐潮牌进入海外市场。团队从一件代表单品入手，邀请当地创作者和媒体展示穿搭。消费者可在品牌集合店直接购买，批发伙伴则将商品带到当地零售店。",
  "Positioning": "项目定位",
  "Brand development and overseas retail for emerging streetwear labels.": "为新锐潮牌提供品牌发展与海外零售服务。",
  "Market focus": "目标市场",
  "North American streetwear is the starting point for international expansion.": "从北美街头潮流市场起步，逐步走向全球。",
  "Scope": "业务范围",
  "Independent retail, overseas content and advertising, brand supply and fulfilment.": "独立零售、海外内容与广告投放、品牌供货和订单履约。",
  "For shoppers": "消费者体验",
  "Distinctive designs at accessible prices, discovered through styling stories and the communities that share them.": "通过穿搭故事和社群分享，发现价格亲民、设计独特的单品。",
  "PSYLOS1 / Storefront": "PSYLOS1 / 在线商店",
  "Open PSYLOS1 store ↗": "进入 PSYLOS1 商店 ↗",
  "Product catalog": "商品目录",
  "Categories & tags": "分类与标签",
  "Catalog & Tags Demo": "目录标签演示",
  "Mobile": "移动端",
  "Most Loved": "人气单品",
  "Snap & Scan": "拍照识别",
  "Brand directory": "品牌目录",
  "Overseas marketing": "海外营销",
  "Overseas content": "海外内容",
  "and advertising": "与广告投放",
  "Local creators introduce a piece through styling. Paid campaigns carry the collection to new audiences and lead shoppers back to the store.": "当地创作者用穿搭介绍单品，付费推广让更多人发现整个系列。",
  "Organic social": "自然传播",
  "75,644 likes · 55 comments": "75,644 次点赞 · 55 条评论",
  "Snapshot · 13 Dec 2026": "数据截至 2026 年 12 月 13 日",
  "Open post ↗": "查看帖子 ↗",
  "10,598 likes · 26 comments": "10,598 次点赞 · 26 条评论",
  "20,632 likes · 44 comments": "20,632 次点赞 · 44 条评论",
  "Paid promotion": "付费推广",
  "247,951 views": "247,951 次浏览",
  "178 saves · 0 comments": "178 次收藏 · 0 条评论",
  "Open Pin ↗": "查看图片 ↗",
  "Storefront": "在线商店",
  "Dolly Bae · Pink satin fang-heel": "Dolly Bae · 粉色缎面尖牙跟鞋",
  "Open store ↗": "进入商店 ↗",
  "Supply network": "供应网络",
  "Brand supply": "品牌供货",
  "and fulfilment": "与订单履约",
  "Brand partners bring their products and supply networks. PSYLOS1 coordinates cross-border logistics so collections can reach customers overseas.": "品牌伙伴提供商品和供应网络，PSYLOS1 统筹跨境物流、支付和广告投放。",
  "PSYLOS1 / Supply network": "PSYLOS1 / 供应网络",
  "Platform overview": "平台概览",
  "Brand partnerships": "品牌合作",
  "Where brands come in": "品牌如何参与",
  "Independent labels bring their products and existing supply networks to PSYLOS1.": "独立品牌带着自己的商品和现有供应网络入驻 PSYLOS1。",
  "Partnership terms": "合作模式",
  "Exclusive rights or semi-managed operations": "独家授权或半托管运营",
  "Inventory": "库存",
  "Brands can retain stock under the agreed terms.": "品牌可按协议自行保管库存。",
  "Cross-border operations": "跨境运营",
  "What PSYLOS1 handles": "PSYLOS1 的职责",
  "PSYLOS1 pools services across brands so each label can reach overseas buyers through a shared operation.": "PSYLOS1 整合各品牌所需的服务，通过共享运营体系触达海外买家。",
  "Logistics": "物流",
  "Payments": "支付",
  "Ad placement": "广告投放",
  "Overseas distribution": "海外分销",
  "Two routes to market": "两种销售渠道",
  "Online retail": "线上零售",
  "The independent store takes orders directly from shoppers.": "独立站直接接收消费者订单。",
  "Wholesale": "批发",
  "Wholesale partners purchase stock and distribute it through local channels.": "批发伙伴采购商品后，通过当地渠道分销。",
  "Market outlook": "市场展望",
  "Bringing independent labels to North America": "让独立品牌走进北美",
  "PSYLOS1 starts with a signature piece. Local creators show shoppers how to wear it, while the online store and wholesale partners give emerging labels a way to reach buyers overseas.": "PSYLOS1 从代表单品切入，由当地创作者演示穿搭，再通过线上商店和批发伙伴帮助新锐品牌触达海外买家。",
  "Pink Satin Fang-Heel": "粉色缎面尖牙跟鞋",
  "MORE CASES": "更多案例",
  "PROJECT PLAN": "项目计划",
  "MA WORLD uses generative AI to curate stories and products inspired by East Asian underground subcultures. At its center are two virtual siblings, a brother and sister with distinct personalities, interests and ways of dressing. Their story unfolds on Instagram, where followers can discover products sold through the project's own online store. Once the team confirms that the stories attract an audience and lead to sales, it plans to explore brand partnerships, character merchandise, licensing and interactive entertainment.": "MA WORLD 以东亚地下亚文化为灵感，用生成式 AI 策划故事与商品。故事的主角是一对虚拟兄妹，他们的个性、爱好和穿衣风格各不相同。粉丝可以在 Instagram 追更，前往独立站购买故事里的商品。待内容吸引到稳定受众并带来销售后，团队计划探索品牌合作、角色周边、授权和互动娱乐。",
  "Open MA WORLD >": "进入 MA WORLD >",
  "Open INS · MAw0r1d >": "查看 Instagram · MAw0r1d >",
  "Open INS · MA Wardrobe >": "查看 Instagram · MA Wardrobe >",
  "Open Viral Content Studio >": "进入爆款内容工作室（需本地） >",
  "View Feature Examples >": "查看功能示例 >",
  "(IN FOCUS)": "(聚焦)",
  "A WORKSPACE FOR": "贯穿拍摄全程的",
  "THE ENTIRE PHOTO SHOOT": "协作空间",
  "Light Mirror brings photographers, stylists, and clients into one workspace. Before the shoot, the team can link visual references and wardrobe details to each shot. Afterward, photographers can compare edits side by side and send their picks to the client for review. Light Mirror saves the approved version for delivery, so the photographer can keep exploring other edits. (Ongoing improvements)": "光镜让摄影师、造型师和客户在同一空间协作。拍摄前，团队可为每个镜头关联参考图与服装细节。拍摄后，摄影师可并排比较不同修图版本，挑选后交给客户审核。系统会保留已确认的交付版本，摄影师也可以继续尝试其他方案。（持续更新中）",
  "Open Light Mirror >": "进入光镜 >",
  "Watch video >": "查看视频 >",
  "CONTACT": "联系我们",
  "Brand export": "品牌出海",
  "Affiliate System": "达人分销系统",
  "Influencer Affiliate System": "达人分销系统",
  "Golf apparel brand": "高尔夫服饰品牌",
  "AI Growth Engine": "AI 增长引擎",
  "GLOBAL AI OPS": "全球 AI 运营",
  "Viral Content Studio / MA WORLD / Light Mirror": "爆款内容工作室 / MA WORLD / 光镜",
  "AI OPS": "AI 运营",
  "ITERATION": "迭代",
  "Open PARDX.AI website >": "访问 PARDX.AI 官网 >",
  "LET'S": "聊聊",
  "TALK": "合作",
  "HELLO!": "你好！",
  "PRIVACY": "隐私",
  "POLICY": "政策",
  "Scroll": "滚动",
  "MAKE IDEALS COME TRUE": "让理想成真"
}));
  for (const [route, values] of Object.entries(titles)) {
    const metadata = window.SiteLocales.metadata[route] ??= {};
    metadata.zh = values;
  }
  window.SiteContent.translations.en.hoood = { projectFooter: 'PSYLOS1' };
  window.SiteContent.translations.en.home.userDistribution = 'USER DISTRIBUTION!';
  const preference = 'cosmik.language';
  window.SiteLocales.initialLanguage = () => {
    const requested = new URLSearchParams(location.search).get('lang');
    // The router removes the query string when it sets the canonical URL.
    if (requested === 'zh' || requested === 'en') {
      try { localStorage.setItem(preference, requested); } catch {}
      return requested;
    }
    try { return localStorage.getItem(preference) === 'zh' ? 'zh' : 'en'; }
    catch { return 'en'; }
  };
  // The visible label and both glitch layers must always show the same language.
  const loader = document.querySelector('.site-loader');
  function syncLoaderLabel(lang) {
    if (!loader) return;
    const text = lang === 'zh' ? '加载中' : 'Loading';
    loader.lang = lang;
    loader.setAttribute('aria-label', text);
    loader.querySelectorAll('.site-loader-label-base, .site-loader-label-layer').forEach(layer => {
      if (layer.textContent !== text) layer.textContent = text;
    });
  }
  // The initial loader appears before the first route finishes rendering.
  window.SiteLocales.syncLoaderLabel = syncLoaderLabel;

  // Preserve inline markup, interactive elements and their listeners on both switches.
  const originals = new WeakMap();
  window.SiteLocales.translateLabels = lang => {
    syncLoaderLabel(lang);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (originals.has(node)) {
        node.data = originals.get(node);
        originals.delete(node);
      }
      if (lang !== 'zh') continue;
      const value = labels.get(node.data.trim().replace(/\s+/g, ' '));
      if (!value || node.parentElement.closest('script,style,svg,[data-i18n]')) continue;
      originals.set(node, node.data);
      node.data = node.data.replace(/\S[\s\S]*\S|\S/, value);
    }
    document.querySelectorAll('.home-recognition-meta, .hero-subtitle').forEach(el => { el.lang = lang; });
  };
  const option = document.querySelector('.language-option[data-lang="en"]');
  if (option) {
    const chinese = option.cloneNode(false);
    chinese.dataset.lang = 'zh';
    chinese.lang = 'zh-Hans';
    chinese.textContent = 'CN';
    chinese.setAttribute('aria-label', '简体中文');
    option.lang = 'en';
    option.after(chinese);
  }
  window.SiteLocales.remember = lang => {
    try { localStorage.setItem(preference, lang); } catch {}
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', lang);
      history.replaceState(history.state, '', url);
    }
  };
})();
