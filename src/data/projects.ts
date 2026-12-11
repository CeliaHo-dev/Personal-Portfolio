export interface ProjectHighlight {
    value: string;
    label: string;
}

export interface ProjectResult {
    value: string;
    label: string;
    note: string;
}

export interface ProjectSection {
    title: string;
    intro?: string;
    bullets?: string[];
}

export interface ProjectGalleryItem {
    src: string;
    alt: string;
    caption: string;
    fit?: "cover" | "contain";
    surface?: "default" | "light" | "brand-red";
    homepageOnly?: boolean;
}

export interface ProjectAsset {
    title: string;
    href: string;
    kind: string;
    note: string;
    poster?: string;
    embedUrl?: string;
}

export interface MediaPlanChannel {
    channel: string;
    share: number;
    amount: string;
    funnel: "Awareness" | "Consideration" | "Conversion";
    role: string;
    kpi: string;
}

export interface MediaPlanPhase {
    name: string;
    weeks: string;
    span: number;
    budgetShare: number;
    focus: string;
}

export interface MediaPlanFlight {
    channel: string;
    /** Weekly weight from 0 (dark) to 3 (heaviest). One value per week. */
    weights: number[];
}

export interface MediaPlanKpi {
    stage: "Awareness" | "Consideration" | "Conversion";
    metric: string;
    target: string;
    measuredBy: string;
}

export interface MediaPlan {
    budgetLabel: string;
    totalWeeks: number;
    channels: MediaPlanChannel[];
    phases: MediaPlanPhase[];
    flighting: MediaPlanFlight[];
    kpis: MediaPlanKpi[];
}

export interface Project {
    slug: string;
    eyebrow: string;
    cardEyebrow: string;
    title: string;
    summary: string;
    intro: string;
    scopeLabel: string;
    executiveSummary: string[];
    achievements: string[];
    icon: string;
    logoSrc?: string;
    logoSurface?: "dark" | "light" | "brand-red";
    badges: string[];
    highlights: ProjectHighlight[];
    results: ProjectResult[];
    sections: ProjectSection[];
    gallery?: ProjectGalleryItem[];
    assets?: ProjectAsset[];
    mediaPlan?: MediaPlan;
    resultsHeading?: string;
    sectionsHeading?: string;
}

export const PROJECTS: Project[] = [
    {
        slug: "accelerating-growth-in-a-declining-market",
        eyebrow: "Featured Project / Launch Campaign",
        cardEyebrow: "Huggies Launch Case",
        title: "Huggies Skin Perfect - Growth in a Declining Market",
        summary: "An award-winning Skin Perfect launch case focused on premiumization, talkability, and share growth in a declining market.",
        intro: "I supported the strategic communications and media rollout for Huggies Skin Perfect, helping position the launch as a premium growth response to a declining and downtrading market rather than a price-led reaction.",
        scopeLabel: "On this page, I focus on the Skin Perfect launch campaign and its recognition footprint, not the full-year always-on ecommerce program.",
        executiveSummary: [
            "Vietnam's mom-and-baby market was already under pressure from economic downturn, more conscious household spending, and declining birth rates, while low-price entrants were forcing market leaders into a damaging value race.",
            "Huggies responded by premiumizing with real innovation: Skin Perfect introduced dual zones for pee and poo to address irritation more effectively, and the campaign made that functional story talkable through the #StopMixingUp idea rooted in moms' daily confusion and overload.",
            "By combining a stronger product story, high-reach entertainment integration, and platform-tailored social content, the launch built both cultural conversation and business momentum, helping Huggies gain share and earn top-tier recognition in 2024.",
        ],
        achievements: [
            "Gold Winner - MMA Smarties Award Vietnam 2024 - Cross Digital Marketing Category",
            "Campaign of the Month - June 2024 - Mindshare",
        ],
        icon: "🏆",
        logoSrc: "/brands/huggies.svg",
        logoSurface: "light",
        badges: ["Huggies Skin Perfect", "Launch Strategy", "Cross Digital"],
        highlights: [
            { value: "Gold", label: "MMA Vietnam 2024" },
            { value: "Jun 2024", label: "Campaign of month" },
            { value: "+360 bps", label: "Share growth" },
        ],
        results: [
            { value: "No.1", label: "Share of voice", note: "250,000 discussions across platforms" },
            { value: "3:1", label: "Earned on paid", note: "Discussion efficiency ratio" },
            { value: "+360 bps", label: "Share growth", note: "Within three months of launch" },
            { value: "+45%", label: "Sales value uplift", note: "Versus first month launch for active baby pants" },
        ],
        sections: [
            {
                title: "Market Context & Challenges",
                intro: "The launch had to work against both macro pressure and category downtrading.",
                bullets: [
                    "Economic downturn and shrinking birth rates were reducing category headroom in the Vietnamese mom-and-baby market.",
                    "Low-price entrants were forcing leaders to cut prices and risk profitability, pushing the market toward value instead of premiumization.",
                    "Huggies needed to protect the business and resist the downward consumption trend without sounding generic or overly technical.",
                ],
            },
            {
                title: "Product Strategy & Innovation",
                bullets: [
                    "Use Huggies Skin Perfect as a disruptive premium innovation built around a clear functional claim: separate pee and poo to reduce irritation more effectively.",
                    "Translate the product function into the #StopMixingUp idea, connecting directly to one of moms' biggest everyday frustrations and making the story more relatable and memorable.",
                    "Keep the brand in premium territory by making functional superiority emotionally and socially talkable, not just clinically explained.",
                ],
            },
            {
                title: "Campaign Execution & Media",
                bullets: [
                    "Launch the campaign across multiple platforms with real stories, entertainment integration, and high-fit family voices to scale awareness quickly.",
                    "Sponsor The Return of Superman and work with the popular Hat Nhai family to anchor the product story in real parent-and-baby situations.",
                    "Extend the idea through short jingles, KOL duplication, and more than 80 celebrities, creators, and communities across TikTok and Facebook with platform-tailored content.",
                ],
            },
            {
                title: "Business Results & Impact",
                bullets: [
                    "The campaign reached No.1 share of voice and generated 250,000 discussions with a 3:1 earned-on-paid discussion ratio.",
                    "Within three months of launch, Huggies increased share by +360 basis points and active baby pants sales value rose +45% versus the first launch month.",
                    "Lower-funnel activation contributed an additional +20%, proving the campaign delivered not just talkability but commercial impact.",
                ],
            },
        ],
        gallery: [
            {
                src: "/GroupM_MMA_awards.png",
                alt: "Huggies Skin Perfect MMA award board",
                caption: "The updated MMA visual anchors the Skin Perfect launch case around the award-winning work rather than the year-long commerce deck.",
                fit: "cover",
                homepageOnly: true,
            },
            {
                src: "/GroupM_GroupPhoto.jpeg",
                alt: "Huggies Skin Perfect group photo",
                caption: "The project page opens with the team-side campaign visual while keeping the MMA board for homepage recognition.",
                fit: "cover",
            },
        ],
        assets: [
            {
                title: "MMA Campaign Case Video",
                href: "/MMA_accelarate_in_decline_market.mp4",
                kind: "Video",
                note: "Campaign video source used to shape the project narrative, including market context, product story, media rollout, and business impact.",
                poster: "/GroupM_MMA_awards.png",
                embedUrl: "https://player.vimeo.com/video/1178875238?badge=0&autopause=0&player_id=0&app_id=58479",
            },
            {
                title: "MMA Smarties Winners Page",
                href: "https://www.mmaglobal.com/smarties-2024/finalists/winners/region:10",
                kind: "External",
                note: "Public-facing proof of the Vietnam MMA Smarties 2024 result for this campaign.",
            },
        ],
    },
    {
        slug: "huggies-ecommerce-social-commerce-acceleration",
        eyebrow: "Featured Project / Always-On Growth",
        cardEyebrow: "Huggies 2024 Growth Engine",
        title: "Huggies Ecommerce & Social Commerce Acceleration in 2024",
        summary: "A full-year 2024 commerce program covering ecommerce leadership, TikTok Shop acceleration, and sustained operating discipline.",
        intro: "This is my always-on Huggies growth engine in 2024, separate from the Skin Perfect launch case. It covers sustained ecommerce and social commerce acceleration across the year, including rank leadership, team recognition, and operating rhythm.",
        scopeLabel: "On this page, I focus on the always-on 2024 growth program across ecommerce and social commerce, not the specific Skin Perfect launch campaign.",
        executiveSummary: [
            "The brief for 2024 was to make Huggies grow faster than category growth while preserving stronger ROAS, and at the same time build a top-tier TikTok Shop presence from the ground up.",
            "The response was a year-long ecommerce and social commerce acceleration program: prioritize digital commerce investment, create more sale occasions, scale TikTok Shop with a growth-hacking mindset, and build a tighter traffic-to-conversion pipeline across stores, livestreams, affiliates, and paid media.",
            "That operating system helped Huggies deliver VND 608bn paid GMV, maintain leadership across pure-player ecommerce, turn TikTok Shop from a latecomer channel into a front-runner story within eight months, and earn team-level recognition in September 2024.",
        ],
        achievements: [
            "VND 608bn paid GMV in 2024, up 135% versus 2023",
            "Top 1 Brand across pure players: Shopee, Lazada, and Tiki",
            "Top 1 highest-grossing baby diaper brand on TikTok Shop in August 2024",
            "+58% eCommerce ROAS YoY and +28% total eCommerce / social commerce ROAS uplift",
            "$36,000 bonus achieved for hitting the highest GMV milestone",
            "Team of the Month - Sep 2024",
        ],
        icon: "📈",
        logoSrc: "/brands/huggies.svg",
        logoSurface: "light",
        badges: ["Always-On Commerce", "TikTok Shop", "2024 Growth Program"],
        highlights: [
            { value: "608B", label: "Paid GMV" },
            { value: "No.1", label: "Pure-player rank" },
            { value: "+231%", label: "TikTok H2 vs H1" },
        ],
        results: [
            { value: "VND 608bn", label: "Paid GMV achieved", note: "+135% versus 2023" },
            { value: "+58%", label: "eCommerce ROAS", note: "YoY uplift on pure ecommerce" },
            { value: "+231%", label: "TikTok Shop H2 vs H1", note: "Social commerce acceleration" },
            { value: "184B", label: "Premium GMV", note: "30% of paid GMV vs 14% in 2023" },
        ],
        sections: [
            {
                title: "Commercial Challenge",
                intro: "The year needed a repeatable growth engine, not isolated wins.",
                bullets: [
                    "Huggies grew slower than the category in 2023, even as the category itself was still expanding.",
                    "The brand needed to beat category growth on ecommerce while also building TikTok Shop from zero into a serious growth driver.",
                    "Mindshare had to deliver 464B paid GMV with higher ROAS on ecommerce and then build a 52B paid GMV TikTok Shop business with required ROAS at 8.5.",
                ],
            },
            {
                title: "How the Problem Was Solved",
                bullets: [
                    "Shift more investment from branding-heavy activity into digital commerce so market-share growth could be driven closer to transaction.",
                    "Keep strengthening Huggies leadership across Shopee, Lazada, and Tiki while creating more sale occasions and visibility through Super Huggies Day.",
                    "Accelerate TikTok Shop by winning first-time moms, using shoppertainment, affiliate expansion, audience signal targeting, and a more structured H1-to-H2 traffic pipeline.",
                ],
            },
            {
                title: "Execution",
                bullets: [
                    "Delivered 23 campaigns and 78 livestream sessions across 7 stores and major commerce platforms.",
                    "Built marketplace dominance through stronger SKU visibility, portfolio management, sale-occasion planning, and offsite traffic from CPAS, Criteo, Google Ads, and affiliate creators.",
                    "Scaled TikTok Shop from latecomer to front-runner within eight months through growth hacking, livestream theme usage, stronger video cadence, and clearer budget allocation across LSA, VSA, and PSA.",
                ],
            },
            {
                title: "Why This Case Matters",
                bullets: [
                    "This case shows how I support sustained commercial systems, not just launch moments.",
                    "It also explains how the Huggies business scaled across both ecommerce and social commerce in 2024 without collapsing everything into one vague growth claim.",
                ],
            },
        ],
        gallery: [
            {
                src: "/Huggies_Cam_2024_cover.jpeg",
                alt: "Huggies ecommerce 2024 campaign cover",
                caption: "The 2024 commerce cover now sits with the always-on growth case where it belongs.",
                fit: "cover",
            },
            {
                src: "/Huggies_Cam_2024_result.jpeg",
                alt: "Huggies ecommerce 2024 result board",
                caption: "The result board supports the full-year ecommerce and social commerce acceleration story in 2024.",
                fit: "cover",
            },
        ],
        assets: [
            {
                title: "Huggies TikTok Recognition",
                href: "/WPP_COTM_huggies_tiktok.jpg",
                kind: "Image",
                note: "A supporting recognition image tied to the Huggies TikTok Shop performance story.",
            },
            {
                title: "Employee of the Month Result",
                href: "/WPP_Employeeofthemonth_Result.jpeg",
                kind: "Image",
                note: "A supporting recognition visual tied to the team's Huggies ecommerce performance in 2024.",
            },
        ],
    },
    {
        slug: "blood-is-our-mark",
        eyebrow: "Featured Project / Brand Campaign",
        cardEyebrow: "Culture-Led Campaign",
        title: "Kotex - Blood is our Mark",
        summary: "A culture-led Kotex campaign that reframed period blood from stigma into strength and translated bold social conversation into measurable community and brand response.",
        intro: "I supported a Kotex campaign built around social context as much as media execution. This work shows how a brand can challenge a taboo in Vietnam without losing strategic clarity or measurable impact.",
        scopeLabel: "On this page, I focus on the Blood is our Mark campaign and its recognition, not the separate Kotex TikTok Shop acceleration work that will be added later.",
        executiveSummary: [
            "The campaign started from a social tension: menstruation in Vietnam is still surrounded by silence, stigma, and outdated gender assumptions, which makes even basic conversation difficult.",
            "Kotex responded by reframing blood from something hidden or shameful into a symbol of resilience and identity, using social-first storytelling, artists, and emotionally resonant content to open the conversation in a culturally relevant way.",
            "That approach helped the campaign generate broad engagement, stronger discussion volume, and enough momentum to earn Campaign of the Month recognition in April 2024.",
        ],
        achievements: [
            "Campaign of the Month - Apr 2024 - Mindshare",
            "+17% brand value with Gen Z versus pre-campaign",
        ],
        icon: "🩸",
        logoSrc: "/brands/kotex.png",
        logoSurface: "brand-red",
        badges: ["Kotex", "Culture-Led Strategy", "Mindshare"],
        highlights: [
            { value: "+17%", label: "Brand value with Gen Z" },
            { value: "57.4M", label: "Organic interactions" },
            { value: "42.8M", label: "Campaign views" },
        ],
        results: [
            { value: "235K+", label: "Discussion volume", note: "+30% versus normal" },
            { value: "4,534", label: "UGC videos", note: "Organic community response" },
            { value: "1,000+", label: "Fund submissions", note: "For the Kotex support fund" },
            { value: "#3", label: "Daily ranking", note: "On iTunes and YouTube" },
        ],
        sections: [
            {
                title: "Business & Cultural Problem",
                intro: "The challenge was bigger than a product message.",
                bullets: [
                    "Menstruation is still burdened by shame, silence, and gendered bias in Vietnamese social behavior.",
                    "The stigma makes education harder and limits how openly women can speak about their own experiences.",
                    "For Kotex, the campaign needed to build cultural relevance while still driving measurable brand response.",
                ],
            },
            {
                title: "How the Problem Was Solved",
                bullets: [
                    "Reclaim blood as a symbol of strength instead of embarrassment.",
                    "Use a social-first campaign structure across Facebook and TikTok so the idea can live through conversation, not just one-way messaging.",
                    "Bring in talent and storytelling that make the message feel emotionally real rather than instructional or forced.",
                ],
            },
            {
                title: "Execution",
                bullets: [
                    "A social experiment captured real public reactions and created immediate tension around the taboo.",
                    "A music-led content push extended the idea into culture and participation.",
                    "The campaign then moved from awareness into action through a support fund for girls pursuing their ambitions.",
                ],
            },
            {
                title: "Why This Case Matters",
                bullets: [
                    "This case shows how I contribute to work where strategic impact comes from culture, not only commerce.",
                    "It also broadens my portfolio beyond ecommerce into brand-building with real social meaning.",
                ],
            },
        ],
        gallery: [
            {
                src: "/Kotex_Camp_Cover.jpg",
                alt: "Kotex campaign cover",
                caption: "The campaign cover gives the Kotex case a stronger visual entry point and better reflects the tone of the work.",
                fit: "cover",
            },
            {
                src: "/Kotex_BloodCam_result.jpg",
                alt: "Kotex campaign result visual",
                caption: "A supporting result visual showing the performance and recognition context behind the campaign.",
                fit: "cover",
            },
        ],
        assets: [
            {
                title: "Vietnam Young Lions Campaign Feature",
                href: "https://www.facebook.com/aim.vietnamyounglions/posts/tuy%C3%AAn-ng%C3%B4n-m%E1%BB%9Bi-cho-c%C3%B4-g%C3%A1i-hi%E1%BB%87n-%C4%91%E1%BA%A1i-t%E1%BB%AB-kotex-vi%E1%BB%87t-nam-th%C6%B0%C6%A1ng-hi%E1%BB%87u-m%C3%A1u-chi%E1%BA%BFn-tham-/444924988434705/",
                kind: "External",
                note: "Supporting source covering the campaign background, idea, strategy, execution, and results.",
            },
        ],
    },
    {
        slug: "kiehls-eboutique-mobile-funnel-optimization",
        eyebrow: "Featured Project / Conversion Improvement",
        cardEyebrow: "Kiehl's eBoutique Case",
        title: "Mobile UI/UX Improvement",
        summary: "A Kiehl's brand.com optimization case that improved the mobile checkout journey and supported stronger digital performance during the first three months of the 2022 eBoutique campaign launch.",
        intro: "I used customer-journey analysis to identify mobile checkout friction on the Kiehl's eBoutique website and turn that into clearer improvement priorities for conversion performance.",
        scopeLabel: "On this page, I focus on the Kiehl's brand.com mobile UI/UX improvement case tied to the 2022 eBoutique launch period.",
        executiveSummary: [
            "The Kiehl's eBoutique campaign needed stronger conversion performance shortly after launch, but the mobile purchase journey was carrying too much friction for high-intent users.",
            "I analyzed the checkout flow, identified key leakage points, and translated the findings into clearer UX and routing improvements that simplified the path to purchase.",
            "Those improvements helped enhance digital performance on the brand.com website and supported target achievement within the first three months of the 2022 launch period.",
        ],
        achievements: [
            "Improved checkout flow and enhanced digital performance on Kiehl's brand.com website",
            "Supported the eBoutique campaign in reaching target after the first 3 months of launch in 2022",
            "Customer-journey analysis identified the highest-friction mobile steps before payment completion",
        ],
        icon: "📱",
        logoSrc: "/brands/kiehls.svg",
        logoSurface: "light",
        badges: ["Kiehl's", "Brand.com", "UI/UX Improvement"],
        highlights: [
            { value: "12 to 6", label: "Checkout steps" },
            { value: "-66%", label: "Login-stage leakage" },
            { value: "3 mo.", label: "Target support window" },
        ],
        results: [
            { value: "85.6%", label: "Intent at risk", note: "Between cart and purchase stages" },
            { value: "66.03%", label: "Critical drop-off", note: "At identification / login" },
            { value: "12 to 6", label: "Proposed journey cut", note: "Simplified mobile path" },
            { value: "Brand.com", label: "Digital performance", note: "Enhanced during launch period" },
        ],
        sections: [
            {
                title: "Business Problem",
                intro: "The issue was not traffic alone - it was friction inside the mobile buying path.",
                bullets: [
                    "The Kiehl's eBoutique website asked too much of mobile users before they could complete a purchase.",
                    "Key conversion leakage appeared before payment, especially around identification and checkout complexity.",
                    "For a newly launched eBoutique push, that friction put campaign targets at risk.",
                ],
            },
            {
                title: "How the Problem Was Solved",
                bullets: [
                    "Map the mobile flow in detail and isolate the points where user intent was being lost.",
                    "Recommend a shorter checkout journey, stronger CTA routing, and less forced friction inside the purchase path.",
                    "Treat the UX issue as a business-performance issue, not only a design issue.",
                ],
            },
            {
                title: "Execution",
                bullets: [
                    "The analysis highlighted weak promotional routing, a long purchase sequence, and heavy dependence on forced identification.",
                    "Recommendations focused on simplifying the mobile experience and reducing the barriers between product interest and payment completion.",
                    "Those changes supported stronger digital performance during the early campaign period.",
                ],
            },
            {
                title: "Why This Case Matters",
                bullets: [
                    "This case shows how I translate analytics into clear UX priorities with commercial logic behind them.",
                    "It also gives my portfolio a stronger example of website-performance thinking, not just media-channel thinking.",
                ],
            },
        ],
        gallery: [
            {
                src: "/brands/kiehls.svg",
                alt: "Kiehl's logo",
                caption: "The Kiehl's eBoutique mark anchors the case without overpowering the page with a giant logo treatment.",
                fit: "contain",
                surface: "light",
            },
        ],
        assets: [
            {
                title: "Mobile Funnel Optimization Deck",
                href: "/Mobile_Funnel_Optimization.pdf",
                kind: "PDF",
                note: "Support deck documenting the mobile funnel leakage and the improvement logic applied to the Kiehl's eBoutique journey.",
            },
        ],
    },
    {
        slug: "campaign-performance-dashboard",
        eyebrow: "Featured Project / Analytics & Planning Tool",
        cardEyebrow: "Analytics & Planning Tool",
        title: "Campaign Performance Dashboard - From 14\u00a0Hours to\u00a02",
        summary: "A self-built Meta x TikTok analytics and planning dashboard that cut a recurring reporting task from 14 hours to 2 hours a week across 7 brands.",
        intro: "As Associate Manager, Media Planning at WPP Media, I saw the team losing most of a working week to the same cross-platform reporting routine. I designed and built an internal dashboard that turns raw Meta and TikTok exports into a ready-to-present performance story and a forward-looking planning tool.",
        scopeLabel: "Shown with synthetic data. Brand names, creatives, dates, and metrics are anonymised to protect client confidentiality.",
        executiveSummary: [
            "Weekly performance reporting across 7 beauty brands meant pulling Meta and TikTok exports, consolidating them by hand, and rebuilding the same charts and commentary every cycle - roughly 14 hours of duplicated effort each week.",
            "I built a single dashboard that standardises both platforms into one data model and layers six purpose-built views on top: from an executive story board to creative-level diagnostics and a budget planning simulator.",
            "The tool was rolled out to a 3-person internal team, bringing the weekly reporting workload down to about 2 hours and freeing planners to spend their time on insight and optimisation instead of copy-paste.",
        ],
        achievements: [
            "Cut weekly reporting time from 14 hours to 2 hours (-86%)",
            "Applied across 7 beauty brands within one client portfolio",
            "Successfully deployed to a 3-person internal planning team",
        ],
        icon: "📊",
        badges: ["Meta x TikTok", "Budget Forecasting", "React / TypeScript"],
        highlights: [
            { value: "-86%", label: "Weekly reporting time" },
            { value: "7", label: "Brands covered" },
            { value: "3", label: "Teammates onboarded" },
        ],
        results: [
            { value: "14h to 2h", label: "Weekly reporting", note: "Duplicated consolidation replaced by one live view" },
            { value: "-86%", label: "Time saved", note: "Roughly 12 hours returned to the team every week" },
            { value: "7", label: "Brands covered", note: "One standardised model across the client portfolio" },
            { value: "3", label: "Internal users", note: "Deployed and adopted by the planning team" },
        ],
        sections: [
            {
                title: "The Bottleneck",
                intro: "The problem was not a lack of data - it was the hours spent reshaping it.",
                bullets: [
                    "Meta and TikTok report in different structures, so every weekly update started with manual export, clean-up, and consolidation.",
                    "The same charts, KPI tables, and commentary were rebuilt brand by brand, taking around 14 hours a week.",
                    "Time spent assembling reports was time not spent on optimisation and client recommendations.",
                ],
            },
            {
                title: "What I Built",
                bullets: [
                    "A unified data model that normalises Meta and TikTok delivery into comparable metrics: spend, impressions, clicks, views, engagements, actions, CPM, CPC, CTR, and VTR.",
                    "Six views for different questions: Story Board, Executive Overview, Platform Deep Dive, Brand & Objective, Creative Lab, and Planning.",
                    "Global filters for platform, brand, objective, campaign type, date range, and creative search, plus an English / Vietnamese toggle for local and regional stakeholders.",
                ],
            },
            {
                title: "Planning Simulator",
                intro: "Reporting looks back. The Planning tab answers the planner's forward question: what will this budget buy, and what budget does this KPI need?",
                bullets: [
                    "Budget mode estimates delivery (impressions, reach-driving views, clicks, actions) from a proposed budget using historical CPM, CTR, and VTR benchmarks.",
                    "Goal mode works backwards from a KPI target to the budget required, so proposals start from the objective, not from last year's spend.",
                    "Monte Carlo forecasting returns P10 / P50 / P90 ranges and target-hit probability instead of a single optimistic number.",
                    "Creative mode checks creative sufficiency and fatigue pressure to flag pacing risk before a campaign goes live.",
                ],
            },
            {
                title: "Rollout & Impact",
                bullets: [
                    "Deployed to a 3-person internal team and applied across 7 brands.",
                    "Weekly reporting dropped from 14 hours to about 2 hours, an 86% reduction in duplicated work.",
                    "The public demo runs on synthetic data only - no backend, uploads, or client data - so the work can be shown without compromising confidentiality.",
                ],
            },
        ],
        gallery: [
            {
                src: "/CampaignDashboard_Preview.jpg",
                alt: "Campaign Performance Dashboard story board view with KPI cards and monthly momentum chart",
                caption: "The Story Board view: filters, headline KPIs, and monthly momentum in one screen. Synthetic data shown.",
                fit: "cover",
                surface: "light",
            },
        ],
        assets: [
            {
                title: "Live Dashboard Demo",
                href: "https://campaign-dashboard-smoky.vercel.app",
                kind: "Live Demo",
                note: "Interactive demo running on synthetic data. Explore every tab, filter, and the Planning simulator.",
                embedUrl: "https://campaign-dashboard-smoky.vercel.app",
            },
            {
                title: "Source Code on GitHub",
                href: "https://github.com/CeliaHo-dev/CampaignDashboard",
                kind: "External",
                note: "Repository with the dashboard app, synthetic data pipeline, and privacy guardrails for deployment.",
            },
        ],
    },
    {
        slug: "media-plan-blueprint",
        eyebrow: "Featured Project / Media Planning & Strategy",
        cardEyebrow: "Media Planning & Strategy",
        title: "Media Plan Blueprint - A 12-Week Sunscreen Launch",
        summary: "An end-to-end integrated media plan for a fictional sunscreen launch: brief, audience, channel mix, budget split, flighting, KPIs, and a test-and-learn plan.",
        intro: "Client plans stay confidential, so I built this blueprint to show how I plan. It follows the same steps I use at WPP Media: start from the business objective, define who we need to move, choose the channel mix, phase the budget, and agree how success will be measured before a single dong is spent.",
        scopeLabel: "Illustrative plan: the brand, brief, and benchmarks are fictional and rounded. No client data is used.",
        executiveSummary: [
            "The brief: launch Halo Sun, a fictional premium UV milk, into Vietnam's crowded sunscreen category ahead of summer, with a 5 billion VND budget over 12 weeks and two jobs - build fame from zero and drive first trial on TikTok Shop and Shopee.",
            "The plan pairs a reach-led launch burst (Online Video, Meta, TikTok TopView) with creator-led proof and an always-on commerce engine, front-loading about 45% of spend into weeks 3-6 and finishing on the 5.5 mega-sale.",
            "Every channel carries one job and one KPI, tied together by a measurement framework, a brand lift study, and three in-flight tests with clear reallocation rules at the week-6 review.",
        ],
        achievements: [
            "Objective-to-KPI framework across awareness, consideration, and conversion",
            "Channel mix and budget split across 6 channel groups with a clear role for each",
            "12-week flighting plan with phase-level budget weighting",
            "Test-and-learn design with pre-agreed reallocation rules",
        ],
        icon: "🗺️",
        badges: ["Channel Mix", "Budget Allocation", "Flighting", "Measurement"],
        highlights: [
            { value: "5B ₫", label: "Plan budget" },
            { value: "12 wks", label: "Flight length" },
            { value: "6", label: "Channel groups" },
        ],
        resultsHeading: "Plan Targets",
        results: [
            { value: "60%", label: "Reach 1+", note: "Of urban women 18-34 in HCMC and Hanoi" },
            { value: "35%", label: "Effective reach 3+", note: "Frequency needed for a new brand to land" },
            { value: "+30%", label: "Brand search uplift", note: "Versus the pre-launch baseline" },
            { value: "3.0x", label: "Commerce ROAS", note: "TikTok Shop and Shopee ads combined" },
        ],
        sectionsHeading: "Planning Rationale",
        sections: [
            {
                title: "Business Challenge",
                intro: "A new premium brand entering a category led by well-loved Japanese and Korean names.",
                bullets: [
                    "Awareness starts at zero while incumbents already own the 'light, non-sticky' message.",
                    "A premium price means the plan has to earn consideration, not only reach - discount-led tactics would cheapen the launch.",
                    "Sunscreen demand peaks from March to May, so the window for fame is short and the media has to be on air before the heat does.",
                ],
            },
            {
                title: "Audience & Insight",
                bullets: [
                    "Core audience: urban women 18-34 in HCMC and Hanoi who follow skincare creators and shop beauty on TikTok Shop and Shopee.",
                    "Insight: most people apply sunscreen once in the morning and skip reapplying because it ruins makeup and feels sticky by noon.",
                    "Message: 'Reapply without the redo' - a light UV milk that layers over makeup, which gives creators a natural demo to film.",
                ],
            },
            {
                title: "Channel Mix Rationale",
                bullets: [
                    "Online Video and Meta deliver mass reach fast and cost-efficiently during the launch burst, when 1+ reach matters most.",
                    "TikTok gets an equal share to Online Video because it is where this audience discovers beauty and where the demo idea works best.",
                    "Creators (KOL/KOC) carry proof and trust: a few hero KOLs for fame, many KOCs for real-routine reviews that feed commerce ads.",
                    "Commerce ads and search stay smaller early and scale once demand exists, so money follows intent instead of chasing it.",
                ],
            },
            {
                title: "Budget Phasing & Flighting",
                bullets: [
                    "Tease (weeks 1-2, ~7%): seed creators and build early content before paid reach starts.",
                    "Launch burst (weeks 3-6, ~45%): concentrate reach to cross the frequency threshold quickly instead of spreading thin.",
                    "Sustain & convert (weeks 7-10, ~31%): pull back awareness media, retarget video viewers, and scale commerce ads on proven creatives.",
                    "Mega-sale push (weeks 11-12, ~17%): stack commerce, search, and Meta around 5.5 to convert the demand the burst created.",
                ],
            },
            {
                title: "Measurement Framework",
                bullets: [
                    "One KPI per channel role, rolled up into awareness, consideration, and conversion targets agreed with the client before launch.",
                    "A platform brand lift study in the burst phase measures ad recall and awareness, not only clicks.",
                    "A weekly performance dashboard tracks delivery against plan, and a full post-buy evaluation closes the campaign with learnings for the next one.",
                ],
            },
            {
                title: "Test & Learn",
                intro: "Three tests, each with a decision rule agreed up front.",
                bullets: [
                    "Creator-led vs brand-led creative on TikTok (70/30 split): if creator-led wins on cost per completed view by 20%+, shift the remaining brand-led budget.",
                    "6-second vs 15-second video cuts: keep the cut with the better cost per 3+ reach for the sustain phase.",
                    "Automated vs manual commerce bidding: move 10-15% of budget at the week-6 review toward whichever setup returns the higher ROAS.",
                ],
            },
        ],
        gallery: [
            {
                src: "/Media_Plan_Blueprint_Preview.jpg",
                alt: "Media plan board showing the budget split by channel and a 12-week flighting chart",
                caption: "The plan board: budget split by channel and the 12-week flighting chart.",
                fit: "cover",
                homepageOnly: true,
            },
        ],
        assets: [
            {
                title: "Media Plan Spreadsheet",
                href: "/Media_Plan_Blueprint.csv",
                kind: "CSV",
                note: "The full plan as a spreadsheet: channel roles, budget split, weekly flighting weights, and KPIs.",
            },
            {
                title: "Planning Simulator",
                href: "/projects/campaign-performance-dashboard",
                kind: "Case Study",
                note: "The forecasting tool I built to size budgets against KPI targets, with P10 / P50 / P90 ranges.",
            },
        ],
        mediaPlan: {
            budgetLabel: "5,000,000,000 VND",
            totalWeeks: 12,
            channels: [
                { channel: "Online Video", share: 25, amount: "1.25B ₫", funnel: "Awareness", role: "Mass reach in the launch burst (YouTube, VOD)", kpi: "Reach 1+ / CPM" },
                { channel: "TikTok", share: 25, amount: "1.25B ₫", funnel: "Awareness", role: "Discovery and talkability (TopView, in-feed, Spark Ads)", kpi: "VTR / cost per completed view" },
                { channel: "Meta", share: 20, amount: "1.00B ₫", funnel: "Consideration", role: "Reach top-up, then video-viewer retargeting", kpi: "ThruPlay / CPV" },
                { channel: "Commerce Ads", share: 15, amount: "0.75B ₫", funnel: "Conversion", role: "TikTok Shop and Shopee ads on proven creatives", kpi: "ROAS / new buyers" },
                { channel: "Creators (KOL/KOC)", share: 10, amount: "0.50B ₫", funnel: "Consideration", role: "Proof and trust; content that feeds paid ads", kpi: "Engagement rate / SOV" },
                { channel: "Search", share: 5, amount: "0.25B ₫", funnel: "Conversion", role: "Capture the brand demand the campaign creates", kpi: "CTR / CPC" },
            ],
            phases: [
                { name: "Tease", weeks: "W1-2", span: 2, budgetShare: 7, focus: "Seed creators" },
                { name: "Launch burst", weeks: "W3-6", span: 4, budgetShare: 45, focus: "Build reach fast" },
                { name: "Sustain & convert", weeks: "W7-10", span: 4, budgetShare: 31, focus: "Retarget and scale commerce" },
                { name: "Mega-sale push", weeks: "W11-12", span: 2, budgetShare: 17, focus: "Convert on 5.5" },
            ],
            flighting: [
                { channel: "Creators (KOL/KOC)", weights: [3, 3, 2, 2, 1, 1, 1, 1, 1, 1, 2, 2] },
                { channel: "TikTok", weights: [1, 2, 3, 3, 3, 3, 2, 2, 2, 2, 3, 3] },
                { channel: "Online Video", weights: [0, 0, 3, 3, 3, 3, 1, 1, 1, 1, 0, 0] },
                { channel: "Meta", weights: [0, 1, 3, 3, 2, 2, 2, 2, 2, 2, 3, 3] },
                { channel: "Commerce Ads", weights: [0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3] },
                { channel: "Search", weights: [1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3] },
            ],
            kpis: [
                { stage: "Awareness", metric: "Reach 1+ / 3+ among core audience", target: "60% / 35%", measuredBy: "Platform reach reports" },
                { stage: "Awareness", metric: "Ad recall lift", target: "+8 pts", measuredBy: "Brand lift study" },
                { stage: "Consideration", metric: "Video completion rate", target: "≥25% TikTok · ≥30% YouTube", measuredBy: "Platform video metrics" },
                { stage: "Consideration", metric: "Brand search uplift", target: "+30% vs baseline", measuredBy: "Google Trends, search volume" },
                { stage: "Conversion", metric: "Commerce ROAS", target: "3.0x", measuredBy: "TikTok Shop, Shopee ads" },
                { stage: "Conversion", metric: "New buyers in flight", target: "15,000", measuredBy: "Store back-end" },
            ],
        },
    },
];

export const PROJECTS_BY_SLUG = PROJECTS.reduce<Record<string, Project>>((acc, project) => {
    acc[project.slug] = project;
    return acc;
}, {});
