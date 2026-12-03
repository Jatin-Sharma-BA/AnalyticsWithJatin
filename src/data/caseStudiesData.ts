import { CaseStudyItem } from '../types';

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  // -------------------------------------------------------------
  // Category A: Analytics Projects
  // -------------------------------------------------------------
  {
    id: 'hospital-performance-analytics',
    slug: 'hospital-performance-readmission-analytics',
    title: 'Hospital Performance & 30-Day Readmission Analytics',
    clientOrTopic: 'Healthcare Operational & Clinical Analytics',
    category: 'Analytics Projects',
    projectNature: 'Commercial Analytics Project',
    industry: 'Healthcare & Hospital Operations',
    duration: '4-Week Intensive Diagnostic',
    summary: 'In-depth analytical diagnostic of 100,000+ patient records analyzing 30-day readmission drivers, bed occupancy rates, and length-of-stay bottlenecks across multi-specialty care departments.',
    overview: 'A clinical and operational business analytics initiative evaluating patient stay durations, medication changes, diagnostic categories, and post-discharge factors that drive costly 30-day readmissions.',
    businessContext: 'Modern healthcare institutions operate under severe margin pressures where unscheduled 30-day readmissions penalize hospital accreditation ratings and escalate avoidable operating costs. Hospital leadership required data-backed visibility into departmental bottlenecks.',
    problemStatement: 'Unplanned readmission rates were elevating operational costs, while bed turnaround delays in cardiology and acute care units caused emergency department boarding delays without clear visibility into patient-specific risk factors.',
    objectives: [
      'Quantify primary clinical and demographic predictors of 30-day readmission.',
      'Analyze length of stay (LOS) variance across 8 core medical specialties.',
      'Evaluate the impact of inpatient medication adjustments on discharge outcomes.',
      'Design an executive dashboard tracking bed utilization, discharge velocity, and readmission risk scores.'
    ],
    roleAndContribution: 'Lead Business & Healthcare Data Analyst responsible for data pipeline architecture, exploratory cohort modeling, SQL feature engineering, and interactive dashboard creation.',
    researchAndAnalyticalApproach: 'Applied retrospective cohort analysis on 100,000+ standardized inpatient encounters. Conducted bivariate statistical testing, risk-stratified subgroup analyses, and multi-factor regression to decouple correlation from clinical operational causation.',
    workPerformed: [
      'Cleaned, normalized, and mapped 101,766 patient encounter records with 50+ clinical variables.',
      'Engineered clinical features including admission severity score, polypharmacy count, and prior 12-month admission count.',
      'Built advanced SQL queries for cohort segmentation across age brackets, primary diagnoses, and discharge disposition codes.',
      'Constructed interactive Power BI dashboards with drill-through capabilities from executive overview to physician-level discharge summaries.'
    ],
    toolsAndMethodology: [
      'SQL (PostgreSQL) for cohort filtering and data transformation',
      'Power BI for multi-page executive operational dashboards',
      'Microsoft Excel (Pivot modeling, What-If scenario analysis)',
      'Statistical correlation and risk stratification modeling'
    ],
    keyFindings: [
      'Patients with >= 3 prior hospital visits within 12 months exhibited a 4.2x higher likelihood of 30-day readmission.',
      'Medication adjustments made within 24 hours prior to discharge without a 48-hour follow-up window correlated with a 28% spike in emergency returns.',
      'Average Length of Stay (ALOS) was 1.8 days longer than national benchmarks for acute cardiology primarily due to delayed weekend lab clearances.'
    ],
    recommendations: [
      'Implement an automated discharge risk score flagged inside the electronic medical record 48 hours prior to anticipated release.',
      'Establish a standard 72-hour post-discharge telephonic care check-in protocol for high-risk cohorts.',
      'Re-engineer lab diagnostic workflows for Friday afternoon submissions to prevent unnecessary weekend inpatient bed occupancy.'
    ],
    deliverables: [
      'Executive Clinical Analytics Diagnostic Report',
      'Production-Ready Interactive Power BI Dashboard (.pbix)',
      'SQL Analytical Query Codebase and Data Pipeline Documentation',
      'Departmental Length of Stay (LOS) Variance Analysis Sheet'
    ],
    verifiedOutcomes: [
      'Identified actionable clinical workflows capable of reducing unmanaged readmission risk by an estimated 15-20%.',
      'Delivered automated reporting replacing 18 hours per month of manual reporting by administrative staff.',
      'Note: Analysis conducted on retrospective inpatient encounter datasets; operational recommendations presented to clinical operations review board.'
    ],
    learnings: [
      'Healthcare analytics requires rigorous validation against clinical protocols; statistical significance must always be vetted by medical domain experts.',
      'Operational handoffs (such as weekend lab clearances) often introduce greater variance into length-of-stay than clinical condition severity.'
    ],
    relatedServiceIds: ['business-analytics-dashboards', 'business-operations-process-improvement']
  },
  {
    id: 'nykaa-brand-perception',
    slug: 'nykaa-brand-perception-market-analysis',
    title: 'Nykaa Brand Perception & Beauty E-Commerce Market Analysis',
    clientOrTopic: 'Omnichannel Beauty & Personal Care Commerce',
    category: 'Analytics Projects',
    projectNature: 'Strategic Research & Market Audit',
    industry: 'Consumer Internet & D2C E-Commerce',
    duration: '3-Week Deep-Dive Research Project',
    summary: 'Comprehensive market intelligence audit evaluating Nykaa’s brand positioning, consumer sentiment across product categories, pricing competitiveness, and omnichannel fulfillment moat against Tier-1 competitors.',
    overview: 'A deep-dive market research and brand perception study evaluating consumer sentiment, repeat purchase drivers, category margins, and competitive threats across the Indian beauty and personal care landscape.',
    businessContext: 'With rapid entry from Tata CliQ Palette, Reliance Tira, and quick-commerce players (Blinkit, Zepto) delivering beauty essentials in 10 minutes, legacy beauty commerce platforms must defend their high-AOV premium positioning.',
    problemStatement: 'Understanding whether consumer sentiment shifts toward speed and price discounts threaten Nykaa’s curated luxury brand equity and loyalty program retention.',
    objectives: [
      'Benchmark consumer sentiment across 15,000+ consumer reviews and social touchpoints.',
      'Map price elasticity and promotional discount dependencies across mass, masstige, and luxury beauty tiers.',
      'Evaluate omnichannel physical store role in driving high-margin private label penetration.',
      'Formulate strategic defensive and offensive recommendations for customer lifetime value (LTV) enhancement.'
    ],
    roleAndContribution: 'Strategic Market Intelligence Lead designing the benchmarking taxonomy, crawling review sentiment structures, synthesizing financial report insights, and authoring the strategic executive report.',
    researchAndAnalyticalApproach: 'Multi-source secondary research combining annual investor reports, sentiment classification across consumer review samples, competitor pricing scraping across 200 key SKUs, and retail footprint analysis.',
    workPerformed: [
      'Analyzed price points and promotional discount frequencies across Nykaa, Tira, and Amazon India for 200 benchmark beauty SKUs.',
      'Coded qualitative customer feedback across fulfillment speed, authenticity assurance, product expiry, and return ease.',
      'Evaluated private label margin contributions (Nykaa Cosmetics, Kay Beauty) vs third-party brand distribution fees.',
      'Created a strategic positioning map identifying vulnerability in the 500-1,500 INR price segment.'
    ],
    toolsAndMethodology: [
      'Secondary Market Intelligence & Public Filings Audit',
      'Competitor Price Benchmarking Matrix (Excel)',
      'Customer Sentiment Taxonomy & Review Classification',
      'SWOT & Strategic Positioning Framework'
    ],
    keyFindings: [
      'Brand authenticity remains Nykaa’s highest-rated attribute (89% trust rating), protecting its luxury/prestige segment from quick-commerce inroads.',
      'Mass and daily-care replenishment items (< 600 INR) show high vulnerability to quick-commerce delivery timelines.',
      'Private label brands yield 2.4x higher gross margins than third-party distribution, yet store associates under-recommend them when commissions are uniform.'
    ],
    recommendations: [
      'Double down on exclusive international prestige brand partnerships where quick-commerce lacks supply chain authenticity clearance.',
      'Restructure Nykaa Prive rewards to emphasize exclusive masterclasses and sample tiers rather than flat percentage discount vouchers.',
      'Align store staff incentives specifically to high-margin private-label trials and consultation conversions.'
    ],
    deliverables: [
      '38-Slide Executive Strategy Presentation',
      'Beauty Commerce Competitor Benchmarking Matrix',
      'Consumer Sentiment & Friction Point Report',
      'Category Vulnerability & White-Space Assessment'
    ],
    verifiedOutcomes: [
      'Produced comprehensive strategic reference deck on consumer switching costs and brand perception.',
      'Identified the 800-1,500 INR category as the prime battleground requiring curated bundles rather than direct price competition.',
      'Note: Conducted as an independent market intelligence and strategy study.'
    ],
    learnings: [
      'In consumer e-commerce, speed does not entirely displace trust for high-consequence products (like skincare and luxury cosmetics).',
      'Omnichannel physical stores serve primarily as trust anchors and experiential trial centers rather than mere pickup points.'
    ],
    relatedServiceIds: ['market-research-competitive-analysis', 'business-model-pricing-strategy']
  },
  {
    id: 'regional-sales-performance',
    slug: 'regional-sales-performance-analytics',
    title: 'Regional Sales Performance & Territory Profitability Modeling',
    clientOrTopic: 'Multi-Territory Commercial Distribution',
    category: 'Analytics Projects',
    projectNature: 'Commercial Analytics Project',
    industry: 'B2B Distribution & Wholesale Goods',
    duration: '3-Week Analytics Engagement',
    summary: 'Consolidation and performance modeling of multi-region sales transactions across 4 geographical zones, revealing hidden territory margin leakage, dealer discount abuses, and quota misalignments.',
    overview: 'A commercial analytics initiative analyzing 3 years of regional transactional sales data across four domestic zones, uncovering stark variations between top-line revenue volume and bottom-line net margin contribution.',
    businessContext: 'A growing distributor experienced record top-line revenue growth (+24% YoY) but suffered declining operating profits. Management lacked cross-regional visibility into trade discounts, freight costs, and credit payment cycles.',
    problemStatement: 'Sales leadership rewarded volume over profitability, leading field managers to grant excessive spot discounts and extend 90-day credit terms to low-margin clients, diluting working capital.',
    objectives: [
      'Consolidate disjointed transactional records across North, South, East, and West sales zones.',
      'Calculate true Contribution Margin 2 (CM2) incorporating freight, storage, and dealer credit terms.',
      'Identify the top 20% unprofitable dealer accounts driving working capital drag.',
      'Build a dynamic Power BI regional sales dashboard for monthly executive review.'
    ],
    roleAndContribution: 'Analytics Consultant. Led data cleaning, SQL transactional queries, contribution margin formula modeling, and Power BI report authoring.',
    researchAndAnalyticalApproach: 'Transactional database analysis covering 45,000+ sales orders. Implemented ABC product categorization, dealer profitability waterfall analysis, and geographic variance modeling.',
    workPerformed: [
      'Extracted and cleansed 45,000+ order rows across disparate ERP branches.',
      'Built a centralized SQL data model linking invoices, freight tables, and accounts receivable logs.',
      'Formulated net margin logic factoring freight distance, volume rebate slabs, and cost-of-capital on overdue receivables.',
      'Designed executive and regional manager views with territory drill-downs and discount threshold alerts.'
    ],
    toolsAndMethodology: [
      'SQL for data merging and transactional aggregation',
      'Power BI (DAX modeling, regional heatmaps, interactive slicers)',
      'Advanced Excel (Waterfall charts, dealer sensitivity testing)',
      'ABC & 80/20 Profitability Segmentation'
    ],
    keyFindings: [
      'The Western sales zone generated 38% of total volume but contributed only 14% of operating profit due to unmonitored logistics freight absorption.',
      '12 Tier-A dealers routinely delayed payments to 110 days while still claiming upfront 5% cash-discount rebates.',
      'Three product SKUs in the mid-tier category were consistently sold at negative gross margins when expedited freight was incurred.'
    ],
    recommendations: [
      'Implement strict system-enforced discount authorization matrices requiring VP sign-off for gross margins below 18%.',
      'Tie regional sales manager bonuses to Net Margin Realization rather than raw booked invoiced volume.',
      'Revamp dealer terms: strictly freeze discount eligibility for accounts with outstanding dues beyond 45 days.'
    ],
    deliverables: [
      'Regional Sales & Margin Diagnostic Report',
      'Interactive Power BI Sales & Territory Profitability Dashboard',
      'Dealer Margin Variance Matrix & Account Classification Sheet',
      'Sales Incentive Realignment Framework'
    ],
    verifiedOutcomes: [
      'Identified over 4.2M INR in annual profit leakage caused by unearned cash discounts and rogue freight absorption.',
      'Streamlined quarterly sales reporting turnaround from 14 days down to real-time automated dashboard updates.',
      'Note: Analytics model deployed across client operations.'
    ],
    learnings: [
      'Volume-based incentives without margin guardrails will inevitably erode enterprise value.',
      'Data visibility alone drives accountability: simply publishing the dealer margin leaderboard changes sales rep behavior.'
    ],
    relatedServiceIds: ['business-analytics-dashboards', 'business-model-pricing-strategy']
  },
  {
    id: 'amazon-fresh-analytics',
    slug: 'amazon-fresh-business-analytics',
    title: 'Amazon Fresh Business Analytics & Quick-Commerce Basket Dynamics',
    clientOrTopic: 'Grocery Quick-Commerce & Fulfillment Operations',
    category: 'Analytics Projects',
    projectNature: 'Commercial Analytics Project',
    industry: 'Retail & Quick Commerce',
    duration: '3-Week Research & Modeling Sprint',
    summary: 'Granular basket analysis and fulfillment economics evaluation investigating Average Order Value (AOV), SKU affinity, perishables wastage rates, and delivery slot efficiency in dense urban clusters.',
    overview: 'An operational and consumer purchasing study assessing grocery e-commerce basket composition, cross-category attachment rates, and delivery unit economics in metro markets.',
    businessContext: 'Quick-commerce grocery platforms struggle with tight unit economics where last-mile fulfillment costs must be recouped through optimal basket sizes, private label penetration, and low perishables write-downs.',
    problemStatement: 'Low Average Order Value (AOV) and high delivery density costs threaten unit economics without strategic bundle recommendations and targeted delivery slot pricing.',
    objectives: [
      'Analyze market basket association rules (Apriori affinity) across staple, fresh, and impulse categories.',
      'Evaluate delivery slot utilization and density economics across time-of-day cohorts.',
      'Model the impact of minimum order thresholds on checkout drop-off rates versus contribution margin.',
      'Provide concrete merchandising and promotional bundling recommendations.'
    ],
    roleAndContribution: 'Data Analyst and Strategy Consultant handling transaction modeling, affinity analysis, and unit economics simulation.',
    researchAndAnalyticalApproach: 'Applied Market Basket Analysis (affinity and lift calculations) alongside cohort time-of-day order clustering to model contribution margins across delivery modes.',
    workPerformed: [
      'Analyzed multi-category grocery transaction logs with 25,000+ checkout events.',
      'Computed item-pair support, confidence, and lift metrics for cross-sell recommendations.',
      'Simulated financial impact of shifting minimum free delivery thresholds from 499 to 599 INR.',
      'Visualized slot fulfillment utilization across weekday morning vs weekend evening peaks.'
    ],
    toolsAndMethodology: [
      'Python / Pandas for Market Basket association mining',
      'Power BI for transaction visualization and basket decomposition',
      'Microsoft Excel for contribution margin sensitivity models',
      'Affinity & Lift Analysis methodology'
    ],
    keyFindings: [
      'Fresh produce orders had a 68% attachment probability to dairy items, but only an 11% attachment to high-margin personal care or cleaning goods.',
      'Orders placed between 7 AM and 9 AM were 40% more likely to be small single-item emergency breakfast purchases that operated at a negative contribution margin.',
      'A smart post-cart prompt offering a curated staple add-on increased AOV by 18% with negligible cart abandonment in simulation.'
    ],
    recommendations: [
      'Implement dynamic pre-checkout bundles pairing fast-moving low-margin produce with high-margin pantry staples.',
      'Introduce a nominal convenience surcharge for micro-baskets under 300 INR during morning rush hours to drive order consolidation.',
      'Create personalized replenishment reminder widgets for recurring weekly essentials based on historical consumption velocity.'
    ],
    deliverables: [
      'Grocery Basket Dynamics & Affinity Research Report',
      'Unit Economics Contribution Margin Model',
      'Delivery Slot Utilization & Scheduling Heatmaps',
      'Merchandising Cross-Sell & Bundling Playbook'
    ],
    verifiedOutcomes: [
      'Delivered structured merchandising blueprint demonstrating path to +12% AOV expansion.',
      'Identified critical margin thresholds preventing negative-margin micro-deliveries.',
      'Note: Commercial analytics project based on retail transaction benchmarking data.'
    ],
    learnings: [
      'High order frequency without basket depth accelerates operational burnout in last-mile logistics.',
      'Strategic product placement must occur in the pre-checkout drawer, where intent is highest and friction lowest.'
    ],
    relatedServiceIds: ['business-analytics-dashboards', 'business-operations-process-improvement']
  },
  {
    id: 'digital-marketing-campaign-analytics',
    slug: 'digital-marketing-campaign-analytics',
    title: 'Multi-Channel Digital Marketing Campaign Analytics & Attribution',
    clientOrTopic: 'Cross-Platform Performance Marketing & Funnel Diagnostics',
    category: 'Analytics Projects',
    projectNature: 'Commercial Analytics Project',
    industry: 'Digital Media & Performance Marketing',
    duration: '2-Week Analytical Audit',
    summary: 'Consolidation and attribution analysis of paid ad spend across Meta Ads, Google Ads, and remarketing channels, eliminating attribution double-counting and reallocating capital to high-ROAS creative angles.',
    overview: 'A deep performance marketing audit reviewing advertising spend, click-through rates, conversion funnels, and true blended ROAS across multi-platform acquisition channels.',
    businessContext: 'A direct-to-consumer brand was spending heavily across Google Search and Meta Ads, but platform attribution was reporting overlapping conversions, inflating reported ROAS while cash-in-bank margins declined.',
    problemStatement: 'Platform-reported ROAS claimed 3.8x on Meta and 4.2x on Google, yet blended bank revenue indicated an actual ROAS of only 2.1x, masking severe ad fatigue and wasted ad spend on branded search cannibalization.',
    objectives: [
      'Reconcile multi-channel ad spend against actual backend Shopify / payment gateway orders.',
      'Audit search query reports to isolate non-branded incremental conversions from branded search cannibalization.',
      'Evaluate creative fatigue velocity across visual ad variants.',
      'Build a blended marketing efficiency ratio (MER) tracking dashboard.'
    ],
    roleAndContribution: 'Lead Performance Analytics Consultant. Audited UTM structures, built attribution reconciliation model, and created campaign optimization playbooks.',
    researchAndAnalyticalApproach: 'Reconciled first-party analytics (UTM tracking and order IDs) against ad network API reports. Conducted incrementality testing analysis and creative fatigue decay curves.',
    workPerformed: [
      'Extracted 6 months of ad spend and conversion logs across Meta Ads Manager, Google Ads, and payment logs.',
      'Eliminated double-counted attribution by tagging orders with unique first-click and last-click attribution IDs.',
      'Quantified brand search cannibalization where the company paid up to 35 INR per click for users already intending to visit direct.',
      'Constructed a unified Marketing Efficiency Ratio (MER) dashboard tracking daily cash return.'
    ],
    toolsAndMethodology: [
      'SQL & Google BigQuery for UTM order attribution mapping',
      'Tableau & Power BI for daily MER & blended CAC tracking',
      'Microsoft Excel for creative cohort performance decay tables',
      'First-Touch / Last-Touch / Blended Incrementality Modeling'
    ],
    keyFindings: [
      '31% of conversions claimed by Google Search were existing customers clicking on branded search ads that could have been captured via organic SEO.',
      'Meta Ad creative experienced significant fatigue within 18 days, with frequency > 3.2 resulting in a 42% spike in cost per acquisition (CPA).',
      'Video testimonials generated 2.3x higher purchase intent than generic product-on-white lifestyle photography.'
    ],
    recommendations: [
      'Cap branded search spend using exact-match negatives and lower bids, diverting saved budget into high-intent generic non-brand keywords.',
      'Enforce an agile 14-day creative refresh cycle testing at least 4 new hook variations every sprint.',
      'Adopt Blended Marketing Efficiency Ratio (MER = Total Revenue / Total Paid Spend) as the primary steering metric rather than in-platform self-reported ROAS.'
    ],
    deliverables: [
      'Digital Marketing Performance Audit & Attribution Diagnostic',
      'Daily Blended MER & Paid Spend Tracker (Excel & Dashboard)',
      'Brand Search Incrementality & Cannibalization Assessment',
      'Creative Optimization & Testing Protocol Guide'
    ],
    verifiedOutcomes: [
      'Identified over 300,000 INR per month in non-incremental ad spend on brand keywords that was safely reallocated.',
      'Improved true blended ROAS from 2.1x to 2.8x within 45 days post-reallocation.',
      'Note: Implemented on commercial ad accounts.'
    ],
    learnings: [
      'Never rely exclusively on platform-reported attribution; ad networks are incentivized to claim credit for every shared touchpoint.',
      'Incrementality testing is essential for scaling brands spending over 500,000 INR per month.'
    ],
    relatedServiceIds: ['data-driven-marketing-analytics', 'business-analytics-dashboards']
  },
  {
    id: 'digital-presence-audit',
    slug: 'digital-presence-conversion-audit',
    title: 'Enterprise Digital Presence & Funnel Conversion Audit',
    clientOrTopic: 'Website Architecture & Digital Conversion Efficiency',
    category: 'Analytics Projects',
    projectNature: 'Strategic Research & Market Audit',
    industry: 'B2B Services & Enterprise Technology',
    duration: '2-Week Comprehensive Diagnostic',
    summary: 'Technical and user-journey audit examining web traffic behavior, search visibility, mobile bounce rates, and lead capture micro-friction across high-intent conversion pathways.',
    overview: 'A systematic audit of a high-value B2B service firm’s digital footprint, evaluating organic search authority, page speed benchmarks, user scroll engagement, and contact form drop-off friction.',
    businessContext: 'An established corporate services firm was driving substantial traffic from paid LinkedIn campaigns and industry webinars, but high bounce rates and dismal form completion rates (< 1.2%) stalled sales pipeline growth.',
    problemStatement: 'Prospective high-value enterprise clients were visiting the site but failing to convert into discovery calls due to clunky mobile layouts, 12-field inquiry forms, and slow load times.',
    objectives: [
      'Audit page performance, Core Web Vitals, and mobile responsiveness.',
      'Analyze scroll depth, heatmaps, and micro-drop-off rates across key landing pages.',
      'Review technical SEO foundations, semantic structure, and keyword cannibalization.',
      'Provide a prioritised conversion rate optimisation (CRO) backlog.'
    ],
    roleAndContribution: 'Conversion & Digital Analytics Specialist leading heat-map session analysis, speed profiling, and UX copy recommendations.',
    researchAndAnalyticalApproach: 'Combined quantitative analytics (Google Analytics 4 event streams, PageSpeed Insights, Search Console) with qualitative heuristic UX evaluations and form field abandonment logs.',
    workPerformed: [
      'Profiled page load speeds across desktop and mobile 4G network profiles, finding 4.8s mobile LCP on core services pages.',
      'Analyzed field-by-field form abandonment on the client consultation enquiry form.',
      'Audited organic search positioning across 150 primary high-intent B2B keywords.',
      'Created wireframe recommendations for simplified high-converting consultation landing pages.'
    ],
    toolsAndMethodology: [
      'Google Analytics 4 (GA4) custom event funnels',
      'Google Search Console & Technical SEO Crawlers',
      'PageSpeed Insights & Lighthouse performance profiling',
      'Heuristic Conversion Rate Optimisation (CRO) Framework'
    ],
    keyFindings: [
      '62% of mobile visitors bounced before reaching the primary value proposition due to slow asset load and a large uncompressed hero graphic.',
      'Dropping required fields from 11 down to 5 (removing fax, physical address, and detailed text essay) eliminated 47% of form abandonment.',
      'Client case studies were buried behind an unlabeled "Resources" navigation tab, starving visitors of proof before booking.'
    ],
    recommendations: [
      'Re-engineer the consultation form with progressive disclosure: simple 4-field initial capture followed by an optional scheduling calendar.',
      'Elevate client proof and verified logos directly adjacent to the primary hero CTA.',
      'Compress image assets and implement CDN caching to bring mobile LCP under 1.8 seconds.'
    ],
    deliverables: [
      'Digital Presence & Conversion Architecture Audit Report',
      'Technical SEO & Core Web Vitals Optimization Checklist',
      'Form Abandonment & CRO Wireframe Blueprint',
      'High-Intent Keyword Opportunity Matrix'
    ],
    verifiedOutcomes: [
      'Delivered concrete engineering and design roadmap to double inquiry capture rate.',
      'Estimated reduction of 60% in bounce rates by addressing core web vital bottlenecks.',
      'Note: Conducted as a strategic digital presence diagnostic.'
    ],
    learnings: [
      'Enterprise buyers value speed and clarity; asking for too much information upfront signals bureaucracy rather than consulting prestige.',
      'Proof elements (case studies, client outcomes) must never be hidden; they belong in the direct eyeline of the conversion CTA.'
    ],
    relatedServiceIds: ['data-driven-marketing-analytics', 'market-research-competitive-analysis']
  },
  {
    id: 'sugar-cosmetics-analysis',
    slug: 'sugar-cosmetics-instagram-analytics',
    title: 'Sugar Cosmetics Instagram Analytics & Influencer Content Architecture',
    clientOrTopic: 'Social Media Performance & Content ROI Diagnostics',
    category: 'Analytics Projects',
    projectNature: 'Strategic Research & Market Audit',
    industry: 'Consumer Goods, Beauty & Social Commerce',
    duration: '2-Week Social Intelligence Project',
    summary: 'Audited 1,200+ Instagram video reels and brand collaborations, identifying key content formats, audio velocity, and engagement ratios that drive high organic follower-to-buyer transitions.',
    overview: 'A social commerce and digital content analytics study examining Sugar Cosmetics’ social engagement patterns, influencer collaboration tiers, and audience comment sentiment across key product launches.',
    businessContext: 'D2C beauty brands allocate millions to influencer seeding and short-form video production. Brands must understand which specific video formats (swatches, wear-tests, celebrity tie-ins, tutorials) produce authentic commercial resonance rather than passive likes.',
    problemStatement: 'High view counts on social reels failed to correlate reliably with website traffic and product sales, raising the question of which creative architectures generate active product interest.',
    objectives: [
      'Categorize and benchmark 1,200+ Instagram posts across creative format, video duration, and product category.',
      'Analyze comment sentiment (purchase intent vs giveaway spam).',
      'Identify the correlation between influencer tier (nano, micro, macro) and high-intent engagement.',
      'Formulate a data-driven short-form video content strategy.'
    ],
    roleAndContribution: 'Social Media & Brand Analytics Lead. Developed data collection scripts, sentiment categorization rubrics, and content performance matrices.',
    researchAndAnalyticalApproach: 'Structured content analysis combining engagement rate calculations, categorical tag clustering, and manual qualitative review of top 50 viral vs bottom 50 underperforming reels.',
    workPerformed: [
      'Catalogued 1,200 Instagram media items with metrics: views, likes, comment count, and video length.',
      'Segmented content into 6 functional archetypes: Product Demos, Shade Matching, Before/After, Influencer Collabs, Trend Memes, and Promotional Offers.',
      'Calculated Engagement Ratio (ER) and Comment-to-View Ratio (CVR) across categories.',
      'Identified optimal video duration sweet spots and audio trend correlations.'
    ],
    toolsAndMethodology: [
      'Instagram Graph Data Extraction & Python Parser',
      'Microsoft Excel (Pivot tables, correlation matrices)',
      'Content Categorization & Sentiment Coding Matrix',
      'Engagement & Intent Scoring Framework'
    ],
    keyFindings: [
      '15-30 second "Transfer-Proof & Wear-Test" videos yielded a 3.4x higher comment inquiry rate ("which shade?", "where to buy?") compared to lifestyle brand shoots.',
      'Micro-influencers (20k-80k followers) delivered 4.1x higher intent-driven comments per dollar invested than celebrity partnerships.',
      'Posts featuring giveaways saw huge comment volume but 0.08% click-through rate, driving irrelevant algorithm signals that harmed subsequent organic reach.'
    ],
    recommendations: [
      'Rebalance content mix: allocate 60% of video output to short wear-tests and shade swatches on diverse skin tones.',
      'Shift influencer budget toward long-term affiliate retainers with micro-creators rather than one-off macro endorsements.',
      'Cease vanity giveaway loops; replace with product education and problem-solution reels.'
    ],
    deliverables: [
      'Social Media Performance & Content Diagnostics Report',
      'Creative Format Engagement & Intent Matrix',
      'Micro vs Macro Influencer ROI Framework',
      'Short-Form Video Production Blueprint'
    ],
    verifiedOutcomes: [
      'Delivered clear empirical evidence that functional product proof outperforms high-budget aesthetic lifestyle videos in driving commercial intent.',
      'Note: Conducted as an independent market analytics and brand intelligence project.'
    ],
    learnings: [
      'Views are a vanity metric; comment quality and product inquiry depth are the only reliable social signals for commercial purchase intent.',
      'Diverse real-world product application builds trust faster than studio lighting.'
    ],
    relatedServiceIds: ['data-driven-marketing-analytics', 'market-research-competitive-analysis']
  },
  {
    id: 'zomato-order-analysis',
    slug: 'zomato-order-restaurant-analytics',
    title: 'Zomato Food Delivery Order & Restaurant Operational Analytics',
    clientOrTopic: 'Food-Tech Logistics & Merchant Economics',
    category: 'Analytics Projects',
    projectNature: 'Commercial Analytics Project',
    industry: 'Food Technology & Quick Delivery Logistics',
    duration: '3-Week Analytics Diagnostic',
    summary: 'Analyzed 50,000+ restaurant order records across cuisine types, delivery radius brackets, peak order windows, and rating tiers to model cloud kitchen profitability and delivery delays.',
    overview: 'A data-intensive study dissecting restaurant delivery performance, kitchen prep times, rider transit friction, and order discount patterns across multi-cuisine urban cloud kitchens.',
    businessContext: 'Cloud kitchens and restaurant partners face fierce platform competition on food aggregators like Zomato. High platform commission rates (20-25%) leave minimal room for errors in preparation time and rider delays.',
    problemStatement: 'High kitchen prep times (KPT) during 8 PM - 10 PM weekend rushes caused rider wait times, food temperature degradation, and negative customer ratings that triggered platform algorithmic demotions.',
    objectives: [
      'Quantify the impact of kitchen preparation delays on customer satisfaction ratings and repeat orders.',
      'Model demand curves across cuisine types to optimize kitchen staffing shifts.',
      'Analyze discounting elasticity across order value bands.',
      'Develop an operational efficiency scorecard for cloud kitchen management.'
    ],
    roleAndContribution: 'Data Analyst handling SQL queries, delivery metric modeling, and operational scorecard visualization.',
    researchAndAnalyticalApproach: 'Multi-variable transactional data analysis examining 50,000+ anonymized food delivery orders. Created delivery time decomposition models (Order to Prep, Prep to Pickup, Pickup to Drop).',
    workPerformed: [
      'Aggregated order logs including timestamps, order values, item counts, ratings, and delivery distances.',
      'Built SQL queries decomposing total fulfillment time into KPT (Kitchen Prep Time) and RTT (Rider Transit Time).',
      'Segmented order cancellations and refund rates by preparation delay thresholds.',
      'Designed an operational kitchen health dashboard in Power BI.'
    ],
    toolsAndMethodology: [
      'SQL for order aggregation and delivery time decomposition',
      'Power BI for restaurant operations dashboard',
      'Microsoft Excel for cuisine demand elasticity models',
      'Operations Queuing & Cycle-Time Analytics'
    ],
    keyFindings: [
      'When Kitchen Prep Time exceeded 22 minutes, customer ratings dropped by an average of 0.8 stars, cutting organic listing visibility by 35% on the subsequent day.',
      'Orders containing more than 4 distinct custom items experienced 2.2x higher packaging errors and rider wait times.',
      'Biryani and North Indian categories showed rigid price elasticity, whereas fast food and desserts were highly sensitive to 50 INR discount triggers.'
    ],
    recommendations: [
      'Cap kitchen menu breadth during 8:00 PM - 10:00 PM peak periods, pausing complex low-margin items to protect fast-prep throughput.',
      'Pre-pack high-volume accompaniments (salads, dips, cutlery) during afternoon prep windows to eliminate final-stage dispatch delays.',
      'Implement real-time kitchen tablet alerts when active ticket queue exceeds 8 orders to throttle platform dispatch buffer automatically.'
    ],
    deliverables: [
      'Food Delivery Operational Analytics & KPT Report',
      'Interactive Restaurant Operations Power BI Dashboard',
      'Peak-Hour Menu Engineering & Throughput Optimization Guide',
      'Cuisine Price Elasticity & Discounting Model'
    ],
    verifiedOutcomes: [
      'Mapped concrete operational changes capable of trimming 6-8 minutes off average weekend order preparation cycles.',
      'Identified critical menu trimming opportunities to prevent algorithmic platform penalties.',
      'Note: Analytics model formulated on food delivery transactional datasets.'
    ],
    learnings: [
      'On delivery platforms, kitchen operational speed directly dictates customer discovery algorithms; fast dispatch creates a compounding positive visibility loop.',
      'Menu complexity during peak hours is the primary destroyer of restaurant delivery profitability.'
    ],
    relatedServiceIds: ['business-analytics-dashboards', 'business-operations-process-improvement']
  },

  // -------------------------------------------------------------
  // Category B: Startup & Business Engagements
  // -------------------------------------------------------------
  {
    id: 'pvc-electrical-wire',
    slug: 'pvc-electrical-wire-business-process-transformation',
    title: 'PVC Electrical Wire Manufacturing: Business Process Transformation',
    clientOrTopic: 'PVC Electrical Wire & Conduit Manufacturing (Commercial Transformation)',
    category: 'Startup & Business Engagements',
    projectNature: 'Commercial Manufacturing Engagement',
    industry: 'Electrical Wire Manufacturing',
    duration: 'January 2024 – March 2026',
    summary: 'A business transformation initiative focused on shifting a PVC electrical wire manufacturing business from traditional B2C and open-market sales towards a structured B2B model serving builders, contractors, and project-based buyers.',
    overview: 'A business transformation initiative focused on shifting a PVC electrical wire manufacturing business from traditional B2C and open-market sales towards a more structured B2B model serving builders, contractors and project-based buyers.\n\nThe work involved understanding customer requirements, coordinating production planning, managing raw-material availability, structuring commercial terms and improving the order-to-payment workflow.',
    businessContext: 'The electrical wire manufacturing business operated in a competitive market where raw-material prices, particularly copper, directly influenced production costs and margins.\n\nThe business needed a more structured approach to customer acquisition, production planning and payment management to serve larger B2B requirements.',
    problemStatement: 'The traditional open-market approach created challenges in demand visibility, production planning, working-capital management and payment-cycle coordination.\n\nA more organised B2B operating model was needed to connect confirmed customer orders with raw-material planning, production capacity, delivery commitments and financial control.',
    objectives: [
      'Transition from B2C/open-market selling towards B2B customer relationships.',
      'Build relationships with builders and contractors.',
      'Align production with confirmed customer demand.',
      'Improve raw-material and resource planning.',
      'Establish structured commercial terms and staged payments.',
      'Improve coordination between operations and finance.'
    ],
    roleAndContribution: 'Operational Business Consultant & Project Coordinator across B2B business development, customer coordination, operational planning and commercial processes. Coordinated customer requirements with production resources, cost estimates, delivery schedules and payment milestones to drive the B2B transformation.',
    researchAndAnalyticalApproach: 'Evaluated customer requirements, project demand, raw-material availability, production capacity and payment feasibility before proceeding with orders.\n\nThe operating workflow followed: Client/Site Inspection → Raw-Material & Resource Check → Operations Budget → Finance Review → Staged Payments → Production & Delivery.',
    workPerformed: [
      'Supported the transition from open-market B2C selling towards B2B relationships.',
      'Coordinated with builders, contractors and project-based customers.',
      'Assessed site and client requirements before order planning.',
      'Reviewed raw-material and resource availability.',
      'Coordinated operational budgets with finance review.',
      'Helped structure staged payment terms: 20% advance, 30% during order preparation, 30% at delivery, and 20% after 15–45 days.',
      'Worked with a 4% commission/discount mechanism in the commercial arrangement.',
      'Supported production planning around confirmed demand.'
    ],
    toolsAndMethodology: [
      'B2B Business Development',
      'Customer and Project Coordination',
      'Production & Resource Planning',
      'Order-to-Delivery Workflow',
      'Operations Budgeting',
      'Payment Milestone Structuring',
      'Commercial Negotiation'
    ],
    keyFindings: [
      'Production planning becomes more predictable when aligned with confirmed B2B demand rather than speculative open-market inventory.',
      'Raw-material availability and pricing have a direct impact on production feasibility and commercial margins.',
      'Staged payments help coordinate working capital with order preparation, delivery and post-delivery collections.'
    ],
    recommendations: [
      'Prioritise confirmed B2B orders when planning production.',
      'Maintain stronger coordination between sales, operations and finance.',
      'Review raw-material costs before finalising commercial commitments.',
      'Use milestone-based payment terms to manage working-capital exposure.',
      'Build repeat business through builder and contractor relationships.'
    ],
    deliverables: [
      'B2B customer and project coordination process',
      'Order assessment and resource-check workflow',
      'Operations budgeting and finance-review sequence',
      'Staged payment structure',
      'Production planning aligned with customer demand'
    ],
    verifiedOutcomes: [
      'During the period of involvement, the business operated with reported figures of: approximately 3,000–4,000 kg monthly production; approximately 200–250 clients; exposure to 180+ projects across Delhi-NCR; and approximately 15–18 operating days per month.',
      'Note: These figures describe the business operating context and should not be interpreted as individually generated results.'
    ],
    learnings: [
      'Manufacturing is not only about production capacity. It requires coordination between demand, raw materials, working capital, commercial commitments and delivery.',
      'The B2B transition provided practical exposure to how operational discipline and customer relationships influence manufacturing business sustainability.'
    ],
    relatedServiceIds: ['business-operations-process-improvement', 'business-model-pricing-strategy', 'zero-to-one-business-planning']
  },
  {
    id: 'polkraft-analytics-pmp',
    slug: 'polkraft-analytics-political-technology-analysis',
    title: 'Polkraft Analytics (PMP): Political Technology & Business Analysis',
    clientOrTopic: 'Polkraft Analytics (Political Technology / Election Management)',
    category: 'Startup & Business Engagements',
    projectNature: 'Startup Project Engagement',
    industry: 'Political Technology / Election Management',
    duration: 'Startup Project Engagement',
    summary: 'Business analysis and product research contribution for an early-stage political technology initiative, translating election-management and ground-coordination workflows into structured platform requirements and CRM-style specifications.',
    overview: 'Contributed to an early-stage political technology initiative focused on developing a digital platform for election management, political research and constituency-level coordination.\n\nThe work involved political research, business analysis, documentation and understanding how operational requirements could be organised into a structured portal and CRM-style system.',
    businessContext: 'Political campaigns involve multiple stakeholders, large volumes of constituency information, ground-level coordination and time-sensitive decisions.\n\nThe project explored how a centralised digital platform could support election-related operations through structured information, workflows and management capabilities.',
    problemStatement: 'Political operations can involve fragmented information, manual coordination and difficulty tracking constituency-level activities.\n\nThe proposed platform needed a clearer understanding of user requirements, operational workflows and the business processes that a digital system would support.',
    objectives: [
      'Understand election-management workflows.',
      'Research political and constituency-level information.',
      'Identify business requirements for a political technology platform.',
      'Organise portal and CRM-related functional requirements.',
      'Document business processes and user workflows.'
    ],
    roleAndContribution: 'Contributed to the early-stage project through political research, preparation of analytical reports and business documentation. The role involved translating operational ideas into structured requirements and helping organise the proposed portal\'s workflow and CRM direction.',
    researchAndAnalyticalApproach: 'The work included political and constituency-level research, information gathering and analysis of operational requirements. The focus was on understanding how election-related activities could be represented through structured data, workflows and management processes.',
    workPerformed: [
      'Prepared political research reports.',
      'Conducted constituency and political information research.',
      'Explored election-management portal requirements.',
      'Worked on business requirements and BRD-related documentation.',
      'Helped structure CRM-related workflows and operational requirements.',
      'Examined how political information and campaign activities could be organised within a centralised platform.'
    ],
    toolsAndMethodology: [
      'Business Requirements Documentation (BRD)',
      'Business Process Analysis',
      'Political & Constituency Research',
      'Workflow Structuring',
      'CRM Requirement Mapping',
      'Stakeholder and Operational Requirement Analysis'
    ],
    keyFindings: [
      'Political operations require structured information to support constituency-level visibility and coordination.',
      'A political technology platform needs to reflect actual campaign workflows rather than operate only as a data repository.',
      'CRM and workflow requirements need to be aligned with the operational needs of the people managing election activities.'
    ],
    recommendations: [
      'Organise political information through structured data categories.',
      'Map campaign workflows before defining platform functionality.',
      'Separate user requirements according to operational responsibilities.',
      'Design CRM workflows around practical election-management activities.'
    ],
    deliverables: [
      'Political research reports',
      'Business requirements documentation contributions',
      'Portal and CRM workflow requirements',
      'Business process and operational analysis'
    ],
    verifiedOutcomes: [
      'Jatin contributed to the research and business-analysis groundwork of an early-stage political technology initiative.',
      'The work provided exposure to translating a business concept into operational requirements and product documentation.',
      'Note: This case study represents project contributions and early-stage analysis. It does not claim that the proposed platform was fully launched or commercially deployed.'
    ],
    learnings: [
      'A technology product must be designed around the real operational problems of its users. In political technology, understanding campaign processes and stakeholder requirements is as important as defining software functionality.'
    ],
    relatedServiceIds: ['market-research-competitive-analysis', 'startup-idea-validation', 'business-operations-process-improvement']
  },
  {
    id: 'the-kollektor',
    slug: 'the-kollektor-event-operations-process-planning',
    title: 'The Kollektor: Event Operations & Process Planning',
    clientOrTopic: 'The Kollektor (Luxury Retail, Art & Premium Collectibles)',
    category: 'Startup & Business Engagements',
    projectNature: 'Recruitment Assignment / Evaluation Project',
    industry: 'Luxury Retail, Art & Premium Collectibles',
    duration: 'Selection-Stage Assignment',
    summary: 'A business planning assignment analysing operational requirements, execution priorities, and a structured 30-day action plan for a luxury retail and curated collectibles venture.',
    overview: 'A business planning assignment focused on analysing operational requirements and developing a structured execution approach for The Kollektor, a luxury retail and collectibles venture.\n\nThe assignment involved organising business priorities, evaluating execution requirements and presenting a practical 30-day action plan.',
    businessContext: 'Luxury retail and premium collectibles require careful coordination across customer experience, vendor relationships, inventory handling and event or commercial operations.\n\nAn early-stage business needs clearly defined priorities and operational responsibilities to translate its commercial concept into executable activities.',
    problemStatement: 'The assignment required a structured approach to organising business activities and identifying execution priorities.\n\nThe key challenge was to convert a broad business objective into a practical operational plan with clear priorities and timelines.',
    objectives: [
      'Understand the business and its operating requirements.',
      'Identify key operational priorities.',
      'Organise activities into an execution sequence.',
      'Develop a practical 30-day action plan.',
      'Present a structured approach to business execution.'
    ],
    roleAndContribution: 'Prepared and presented a business assignment during the recruitment process. The work demonstrated structured thinking, business research, operational planning and the ability to convert a business problem into an execution roadmap.',
    researchAndAnalyticalApproach: 'Approached the assignment through business problem breakdown, priority identification and timeline-based execution planning. The emphasis was on connecting operational requirements with practical activities and a defined sequence of implementation.',
    workPerformed: [
      'Analysed the business problem presented in the assignment.',
      'Identified key execution priorities.',
      'Structured activities into a 30-day action plan.',
      'Organised operational tasks into a practical sequence.',
      'Presented the proposed execution approach.'
    ],
    toolsAndMethodology: [
      'Business Problem Analysis',
      'Priority-Based Planning',
      '30-Day Execution Roadmap',
      'Operational Task Structuring',
      'Timeline-Based Planning'
    ],
    keyFindings: [
      'Early-stage business execution benefits from breaking broad objectives into smaller operational priorities.',
      'A timeline-based plan makes ownership and sequencing easier to communicate.',
      'Operational planning needs to account for practical execution constraints rather than focus only on high-level ideas.'
    ],
    recommendations: [
      'Prioritise activities based on business urgency and dependencies.',
      'Break execution into manageable milestones.',
      'Establish clear responsibilities for operational tasks.',
      'Review progress against the proposed timeline.'
    ],
    deliverables: [
      'Business analysis and problem breakdown',
      'Priority-based operational plan',
      'Proposed 30-day execution roadmap'
    ],
    verifiedOutcomes: [
      'Jatin progressed through the recruitment process and completed the business assignment.',
      'The Kollektor later selected another candidate whose experience and approach were considered a closer fit. The company acknowledged the effort and dedication demonstrated in the assignment.',
      'Note: This case study documents a recruitment-stage assignment, not a multi-month independent consulting engagement or a claim of implemented business transformation.'
    ],
    learnings: [
      'A strong business plan must be practical, prioritised and executable. A clear roadmap helps communicate how a business objective can be converted into operational action.'
    ],
    relatedServiceIds: ['zero-to-one-business-planning', 'business-operations-process-improvement']
  },
  {
    id: 'pu-copper-mineral-water',
    slug: 'pu-copper-mineral-water-gtm-strategy',
    title: 'PU Copper Mineral Water: Market Research & Go-to-Market Strategy',
    clientOrTopic: 'PU Copper (Packaged Drinking Water & Hospitality Private-Label)',
    category: 'Startup & Business Engagements',
    projectNature: 'Concept & Strategic Involvement',
    industry: 'Packaged Drinking Water / Hospitality',
    duration: 'Strategic Business Initiative',
    summary: 'Originated the business concept and commercial architecture for premium customized private-label bottled water for luxury hotels, along with international export opportunity analysis for Himalayan Dhara water.',
    overview: 'A business initiative exploring opportunities in premium packaged drinking water, with a focus on customised private-label water bottles for hotels and an international-market opportunity for bottled water.\n\nThe concept involved developing commercial offerings, evaluating customer demand and structuring an initial go-to-market approach.',
    businessContext: 'Hotels and hospitality businesses require branded products that align with their identity and customer experience. Customised bottled water offers a potential B2B opportunity by allowing hotels to provide their own branded water without independently building a manufacturing operation. A second business direction explored taking Himalayan Dhara water into international markets.',
    problemStatement: 'The opportunity was to create a commercial model around customised hotel water bottles while testing whether customers would commit to an initial order before production. The business needed a clear product proposition, pricing structure and demand-validation approach.',
    objectives: [
      'Explore the hotel private-label water segment.',
      'Develop a commercial offer for hospitality customers.',
      'Define initial design and order pricing.',
      'Validate customer interest through early commitments.',
      'Explore international-market potential for Himalayan Dhara water.',
      'Develop a practical initial go-to-market direction.'
    ],
    roleAndContribution: 'Jatin originated the PU Copper business concept and contributed to the initial commercial direction and opportunity development. The operating responsibilities were subsequently delegated to other partners. Jatin\'s later involvement was described as a sleeping-partner arrangement, rather than day-to-day operational management.',
    researchAndAnalyticalApproach: 'The concept explored two commercial directions: Model A – Hotel Private-Label Bottled Water (a customised bottle offering for five-star and seven-star hotels, with a design fee and initial order commitment); and Model B – International Water Market (an opportunity to position Himalayan Dhara water for international markets, including Australia, Canada, Germany and the UAE).',
    workPerformed: [
      'Originated the business concept and explored its commercial potential.',
      'Developed the hotel private-label business direction.',
      'Structured an initial pricing proposition: ₹30,000 design fee and ₹1,00,000 first-order value.',
      'Explored the hospitality partner market, with a reported network of 250+ potential hotel partners.',
      'Worked around early customer interest and order commitments.',
      'Explored the international-market proposition for Himalayan Dhara water.',
      'Delegated ongoing business handling to the operating partners.'
    ],
    toolsAndMethodology: [
      'Market Opportunity Assessment',
      'B2B Customer Research',
      'Private-Label Business Model',
      'Product Positioning',
      'Pricing & Commercial Structuring',
      'Early Demand Validation',
      'Go-to-Market Planning'
    ],
    keyFindings: [
      'A private-label proposition allows hospitality businesses to differentiate a routine product through their own brand identity.',
      'A defined design fee and initial order value create a clearer commercial commitment than an open-ended product discussion.',
      'Early customer commitments can provide useful demand signals before production capacity is expanded.'
    ],
    recommendations: [
      'Focus initial customer acquisition on hotels and hospitality businesses.',
      'Clearly communicate customisation, design and order economics.',
      'Validate confirmed demand before committing to larger production capacity.',
      'Develop a separate market-entry strategy for international bottled-water opportunities.'
    ],
    deliverables: [
      'Hotel private-label business concept',
      'Initial pricing and order structure',
      'Hospitality customer proposition',
      'International-market opportunity direction',
      'Initial go-to-market approach'
    ],
    verifiedOutcomes: [
      'The project recorded reported early traction: 283 customers, approximately ₹1.30 lakh in payments received, and initial production planning based on an expected 100–150 customer requirement.',
      'Production capacity was subsequently planned for expansion following higher-than-expected demand.',
      'Note: These figures represent the reported early-stage commercial position. They should not be presented as completed manufacturing output or recurring revenue.'
    ],
    learnings: [
      'A business concept becomes more credible when customer interest turns into measurable commercial commitments.',
      'The initiative provided exposure to private-label positioning, B2B customer acquisition, pricing, early demand validation and the distinction between originating a business and managing its daily operations.'
    ],
    relatedServiceIds: ['market-research-competitive-analysis', 'business-model-pricing-strategy', 'go-to-market-strategy', 'startup-idea-validation']
  },
  {
    id: 'delhi-comic-con-2026',
    slug: 'delhi-comic-con-retail-operations-planning',
    title: 'Delhi Comic-Con 2026: Retail Business & Commercial Operations Planning',
    clientOrTopic: 'Delhi Comic-Con 2026 (Commercial Stall & Retail Operations Planning)',
    category: 'Startup & Business Engagements',
    projectNature: 'Commercial Planning Project',
    industry: 'Events, Entertainment & Retail',
    duration: 'Commercial Planning Project',
    summary: 'Commercial model evaluation and operational planning for a proposed retail stall at Delhi Comic-Con 2026, analyzing stall economics, budget structures, audience demand, and inventory readiness.',
    overview: 'A retail business planning initiative focused on evaluating a commercial stall opportunity at Delhi Comic-Con 2026.\n\nThe work involved considering the commercial model, retail opportunity, customer-facing operations and the financial requirements associated with participating in a large-scale entertainment event.',
    businessContext: 'Comic and pop-culture events bring together audiences with strong interests in collectibles, merchandise and themed products.\n\nFor a retail participant, the commercial opportunity depends on product selection, stall economics, expected customer demand, inventory planning and event-day execution.',
    problemStatement: 'A retail event opportunity needs to be evaluated beyond the stall fee.\n\nThe business must understand the potential commercial return, product and inventory requirements, customer engagement approach and operating costs before committing resources.',
    objectives: [
      'Evaluate the retail opportunity at Delhi Comic-Con 2026.',
      'Structure a commercial model for the proposed stall.',
      'Understand the financial requirements of participation.',
      'Consider product and inventory planning.',
      'Organise the customer-facing retail operations.',
      'Develop an execution approach for the event.'
    ],
    roleAndContribution: 'Contributed to the business-planning direction for a proposed retail opportunity. The scope focused on commercial evaluation and operational planning. Actual event participation, sales and post-event results should only be claimed if separately evidenced.',
    researchAndAnalyticalApproach: 'The planning approach considered the relationship between event participation costs, product economics, customer demand and retail execution. The proposed commercial model was evaluated as a business opportunity rather than treating event participation as a standalone marketing activity.',
    workPerformed: [
      'Evaluated the proposed retail-stall opportunity.',
      'Considered a commercial model with an estimated ₹2.5 lakh stall-related budget.',
      'Examined the relationship between event costs and potential retail sales.',
      'Considered inventory and product requirements.',
      'Structured the commercial and operational planning direction.',
      'Considered customer-facing retail execution requirements.'
    ],
    toolsAndMethodology: [
      'Retail Business Model Analysis',
      'Commercial Cost Assessment',
      'Event Opportunity Evaluation',
      'Inventory Planning',
      'Customer Experience Planning',
      'Operational Requirement Mapping'
    ],
    keyFindings: [
      'Event retail economics need to account for participation costs, inventory and operating expenses before estimating profitability.',
      'Product selection needs to reflect the audience profile and buying interests of the event.',
      'Customer-facing operations and inventory readiness are important to converting event footfall into sales.'
    ],
    recommendations: [
      'Establish a clear break-even sales target before participation.',
      'Align inventory with the expected audience and product demand.',
      'Plan staffing and customer-facing processes in advance.',
      'Track sales and inventory movement during the event.',
      'Evaluate the final commercial performance against the original budget.'
    ],
    deliverables: [
      'Proposed retail commercial model',
      'Stall opportunity assessment',
      'Preliminary budget considerations',
      'Retail operations planning direction',
      'Inventory and customer-experience considerations'
    ],
    verifiedOutcomes: [
      'The work represents commercial and operational planning for a proposed Delhi Comic-Con 2026 retail opportunity.',
      'Note: No completed event sales, realised profit or executed stall outcomes are claimed here.'
    ],
    learnings: [
      'Event-based retail requires a balance between audience understanding, product-market fit, cost control and execution readiness.',
      'A commercially attractive event is not automatically a profitable one; the economics need to be evaluated before committing capital.'
    ],
    relatedServiceIds: ['financial-feasibility-modelling', 'business-model-pricing-strategy', 'business-operations-process-improvement']
  },
  {
    id: 'refynd-labs',
    slug: 'refynd-labs-freight-forwarding-business-research',
    title: 'Refynd Labs: Freight Forwarding Business Research',
    clientOrTopic: 'Refynd Labs (Freight Forwarding & Logistics Technology)',
    category: 'Startup & Business Engagements',
    projectNature: 'Project-Based Business Analysis',
    industry: 'Freight Forwarding / Logistics Technology',
    duration: 'Project Engagement',
    summary: 'Business research and requirements analysis deciphering the freight-forwarding domain, competitor benchmarking, target-company profiles, and BRD documentation for international logistics tech.',
    overview: 'A business research and analysis engagement focused on understanding the freight-forwarding industry and the operational requirements of businesses working in international logistics.\n\nThe work involved industry research, competitor analysis, target-company research and business requirements documentation to support product and business understanding.',
    businessContext: 'Freight forwarding involves coordination across shippers, carriers, customs-related processes, documentation, shipment tracking and logistics partners.\n\nSoftware solutions serving this industry need to understand the actual operational workflows and information requirements of freight-forwarding businesses.',
    problemStatement: 'A logistics technology solution needs a clear understanding of its target market and the business processes it intends to support.\n\nWithout structured industry research and requirements analysis, product development risks overlooking important operational workflows and user needs.',
    objectives: [
      'Understand the freight-forwarding business environment.',
      'Research relevant market participants and target companies.',
      'Study competitor offerings and positioning.',
      'Identify business processes and operational requirements.',
      'Support business requirements documentation.',
      'Translate research into structured business insights.'
    ],
    roleAndContribution: 'Contributed through independent project-based research and business analysis. The work focused on understanding the freight-forwarding domain, researching market participants and supporting the documentation of business and product requirements.',
    researchAndAnalyticalApproach: 'The research approach covered freight-forwarding business models, industry participants and target companies, competitor offerings and positioning, operational processes and business requirements, and documentation of product-related needs.',
    workPerformed: [
      'Conducted freight-forwarding industry research.',
      'Researched relevant companies within the target market.',
      'Conducted competitor research.',
      'Studied the business processes associated with freight-forwarding operations.',
      'Contributed to Business Requirements Document (BRD) preparation.',
      'Organised research findings into business and product-related requirements.'
    ],
    toolsAndMethodology: [
      'Industry Research',
      'Competitor Benchmarking',
      'Target-Company Research',
      'Business Process Analysis',
      'Business Requirements Documentation (BRD)',
      'Requirement Structuring'
    ],
    keyFindings: [
      'Freight-forwarding technology needs to reflect the operational realities of logistics businesses rather than focus only on generic workflow automation.',
      'Understanding target companies and their operating models helps clarify the potential customer segment for a logistics solution.',
      'Competitor research provides context for evaluating product positioning and potential business requirements.'
    ],
    recommendations: [
      'Align product requirements with actual freight-forwarding workflows.',
      'Segment target companies based on business profile and operating needs.',
      'Use competitor research to identify positioning opportunities.',
      'Maintain clear documentation of functional and business requirements.'
    ],
    deliverables: [
      'Freight-forwarding industry research',
      'Competitor research',
      'Target-company research',
      'Business process understanding',
      'BRD and business requirements documentation contributions'
    ],
    verifiedOutcomes: [
      'The engagement provided project-based exposure to the logistics and freight-forwarding domain, with a focus on business research and requirements documentation.',
      'Note: No software deployment, client revenue impact or operational transformation is claimed without supporting evidence.'
    ],
    learnings: [
      'Domain understanding is essential in business analysis. A strong requirements document begins with understanding how an industry operates, who its stakeholders are and what problems its users need to solve.'
    ],
    relatedServiceIds: ['market-research-competitive-analysis', 'startup-idea-validation', 'business-operations-process-improvement']
  },
  {
    id: 'ivy-and-prime',
    slug: 'ivy-and-prime-international-events-operations',
    title: 'Ivy & Prime: International Events & Business Networking Operations',
    clientOrTopic: 'Ivy & Prime (International Events & Business Networking)',
    category: 'Startup & Business Engagements',
    projectNature: 'Short-Term Professional Work Experience',
    industry: 'International Events / Business Networking',
    duration: 'July – August 2026',
    summary: 'Professional engagement gaining hands-on exposure to international event operations, cross-stakeholder communication, and documentation requirements in a fast-paced business environment.',
    overview: 'A short-term professional engagement involving exposure to international event-related business activities and networking operations.\n\nThe experience provided an opportunity to work within an event-oriented business environment and understand the coordination and documentation requirements associated with business operations.',
    businessContext: 'International events and business networking initiatives require coordination across stakeholders, communication, scheduling and operational activities.\n\nThe ability to organise information and maintain structured documentation supports smooth execution and stakeholder coordination.',
    problemStatement: 'The engagement involved working within a developing operational environment where responsibilities, expectations and performance requirements needed to be understood and aligned.',
    objectives: [
      'Understand the organisation\'s business operations.',
      'Gain exposure to international event-related activities.',
      'Support business networking and coordination processes.',
      'Understand operational documentation requirements.',
      'Contribute to assigned business activities.'
    ],
    roleAndContribution: 'Joined Ivy & Prime in a short-term professional capacity in late July 2026. The engagement involved business operations and documentation-related exposure. The scope and ownership of specific event activities should be stated only where supported by actual work records.',
    researchAndAnalyticalApproach: 'Focused on understanding the organisation\'s business activities, operational expectations and documentation requirements.',
    workPerformed: [
      'Joined the organisation around 28 July 2026.',
      'Gained exposure to international event and business networking operations.',
      'Participated in business-related coordination and documentation activities.',
      'Worked through an early performance-evaluation and documentation process.',
      'The engagement concluded in early August 2026.'
    ],
    toolsAndMethodology: [
      'Business Coordination',
      'Operational Documentation',
      'Stakeholder Communication',
      'Event-Related Process Understanding',
      'Task and Performance Review'
    ],
    keyFindings: [
      'Event-related business operations depend on clear coordination and communication across stakeholders.',
      'Defined responsibilities and expectations are important when working in a developing business environment.',
      'Documentation and performance expectations should be aligned with the actual scope of assigned responsibilities.'
    ],
    recommendations: [
      'Define responsibilities and deliverables at the beginning of an engagement.',
      'Maintain clear documentation of assigned activities.',
      'Establish regular communication around priorities and performance expectations.',
      'Align evaluation criteria with the agreed scope of work.'
    ],
    deliverables: [
      'Business operations and documentation exposure records',
      'Stakeholder coordination logs and event process understanding'
    ],
    verifiedOutcomes: [
      'This was a short-term professional engagement that began in late July 2026 and concluded in early August 2026.',
      'Note: It should be represented as short-term professional work experience rather than an independent multi-month consulting project.'
    ],
    learnings: [
      'Working in an early-stage business environment requires clarity around role expectations, communication and documentation. Understanding the agreed scope of responsibility is essential to evaluating performance and professional contribution.'
    ],
    relatedServiceIds: ['business-operations-process-improvement', 'ongoing-founder-advisory']
  },
  {
    id: 'the-cinnamon-kitchen',
    slug: 'the-cinnamon-kitchen-growth-advisory',
    title: 'The Cinnamon Kitchen: FMCG Unit Economics & Retail Expansion Advisory',
    clientOrTopic: 'The Cinnamon Kitchen (Clean-Label Health Food & Confectionery)',
    category: 'Startup & Business Engagements',
    projectNature: 'Independent Consulting Engagement',
    industry: 'FMCG, Health Foods & Packaged Goods',
    duration: 'Strategic Advisory & Operations Review',
    summary: 'Commercial strategy and growth advisory assessing product-level contribution margins, shelf-life logistics, packaging redesign feasibility, and modern trade retail distribution readiness.',
    overview: 'A comprehensive growth and operational advisory engagement for an artisanal clean-label health food brand, transitioning from direct-to-consumer and local distribution to modern retail and quick-commerce channels.',
    businessContext: 'Having built strong organic customer love and viral traction, the brand faced the classic FMCG scale hurdle: entering institutional modern trade and rapid delivery channels required tighter unit economics, extended ambient shelf-life, and robust inventory planning.',
    problemStatement: 'Rapid top-line sales growth was straining production capacity, while channel distributor margins and product return terms threatened cash flow sustainability.',
    objectives: [
      'Deconstruct SKU-level unit economics to identify margin erosion across retail vs direct channels.',
      'Evaluate supply chain, packaging, and shelf-life requirements for multi-city retail expansion.',
      'Model working capital cycles considering modern trade 60-day payment credits.',
      'Provide founder advisory on expansion prioritization across quick-commerce vs premium supermarkets.'
    ],
    roleAndContribution: 'Strategic Business & Growth Advisor. Analyzed production batch costing, modeled distributor discount structures, and advised management on expansion sequencing.',
    researchAndAnalyticalApproach: 'Conducted detailed product costing diagnostics (raw material, packaging, labor, wastage, shipping). Benchmarked FMCG channel margins across Nature’s Basket, Foodhall, Blinkit, and direct-to-consumer web stores.',
    workPerformed: [
      'Built a granular SKU contribution margin model covering all 24 active products.',
      'Identified margin leakage in glass-jar packaging breakage and refrigerated freight costs.',
      'Designed an expansion decision matrix scoring channels on margin, volume potential, and payment risk.',
      'Advised leadership on price tier adjustments to absorb distributor commissions without sacrificing brand value.',
      'Formulated founder decision frameworks for production machinery capital expenditures.'
    ],
    toolsAndMethodology: [
      'SKU-Level Cost-Volume-Profit (CVP) Financial Modeling',
      'FMCG Channel Economics & Working Capital Forecasting',
      'Operations Capacity Stress-Testing',
      'Ongoing Founder Advisory & Decision Frameworks'
    ],
    keyFindings: [
      'Top 4 bestseller SKUs generated 72% of total volume and healthy 58% gross margins, while 8 niche SKUs operated near break-even when short shelf-life returns were factored.',
      'Entering quick-commerce dark stores yielded immediate volume but required guaranteed 48-hour replenishment cycles that existing manual batching could not support.',
      'Shifting to barrier-pouch packaging for specific items extended ambient shelf-life by 45 days and slashed logistics breakage by 94%.'
    ],
    recommendations: [
      'Prune the bottom 6 low-velocity SKUs to free up 30% kitchen production capacity for hero bestsellers.',
      'Implement phased quick-commerce rollout limited to high-density metro pin codes with proven reorder velocity.',
      'Adjust MSRP on select premium spreads by 12% to preserve a minimum 40% margin buffer after distributor cuts.'
    ],
    deliverables: [
      'SKU Profitability & Contribution Margin Audit Sheet',
      'FMCG Retail & Quick-Commerce Channel Expansion Strategy',
      'Working Capital & Inventory Planning Model',
      'Founder Strategic Decision & Advisory Roadmap'
    ],
    verifiedOutcomes: [
      'Clarified product profitability, enabling leadership to eliminate loss-making SKUs and focus capital on high-margin winners.',
      'Protected cash reserves by staggering modern trade expansion to match working capital readiness.',
      'Note: Verified commercial strategy and advisory project.'
    ],
    learnings: [
      'In FMCG, volume without strict SKU-level margin discipline can quickly deplete working capital.',
      'Packaging and shelf-life are not just operational details; they are fundamental strategic determinants of market reach.'
    ],
    relatedServiceIds: ['business-model-pricing-strategy', 'growth-scale-up-advisory', 'business-operations-process-improvement', 'ongoing-founder-advisory']
  }
];
