import React, { useRef } from 'react';
import {
  Lightbulb,
  Search,
  Network,
  Calculator,
  Megaphone,
  TrendingUp,
  Building2,
  Users,
  GraduationCap,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Compass,
  CheckCircle2,
  BookOpen,
  ArrowDown
} from 'lucide-react';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import bizTattvaHero from '../assets/images/biztattva_community_hero_1793522070691.jpg';

export const BizTattvaSection: React.FC = () => {
  const communityChannelsRef = useRef<HTMLDivElement>(null);

  const scrollToChannels = () => {
    if (communityChannelsRef.current) {
      communityChannelsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const discoveryTopics = [
    {
      number: '01',
      title: 'Startup Ideas & Idea Validation',
      icon: Lightbulb,
      items: [
        'Exploring business ideas across emerging sectors.',
        'Understanding market problems and potential solutions.',
        'Evaluating whether an idea has a real commercial opportunity.',
      ],
    },
    {
      number: '02',
      title: 'Market Research & Industry Insights',
      icon: Search,
      items: [
        'Understanding different industries and their value chains.',
        'Exploring customer segments and market opportunities.',
        'Studying competitors, shifting trends and market developments.',
      ],
    },
    {
      number: '03',
      title: 'Business Models & Strategy',
      icon: Network,
      items: [
        'Understanding how different businesses operate in practice.',
        'Exploring revenue models and business structures.',
        'Learning about strategic positioning and competitive moats.',
      ],
    },
    {
      number: '04',
      title: 'Business Costing, Pricing & Unit Economics',
      icon: Calculator,
      items: [
        'Understanding initial startup capital and working costs.',
        'Exploring investment and recurring operating requirements.',
        'Learning about pricing power, gross margins and unit economics.',
      ],
    },
    {
      number: '05',
      title: 'Marketing & Go-to-Market',
      icon: Megaphone,
      items: [
        'Understanding organic and paid customer acquisition.',
        'Exploring positioning and marketing strategies.',
        'Learning how businesses enter and approach new markets.',
      ],
    },
    {
      number: '06',
      title: 'Business Growth & Analytics',
      icon: TrendingUp,
      items: [
        'Exploring sustainable growth and scaling strategies.',
        'Understanding operational metrics and business analytics.',
        'Learning how data and evidence support sound decisions.',
      ],
    },
    {
      number: '07',
      title: 'Company & Business Breakdowns',
      icon: Building2,
      items: [
        'Studying real-world enterprises and case histories.',
        'Understanding how modern organisations run day-to-day.',
        'Exploring the models, strategies, and key decisions behind growth.',
      ],
    },
  ];

  const communityGains = [
    'Develop a better understanding of how businesses actually work.',
    'Discover business ideas and evaluate commercial opportunities.',
    'Learn to think critically about markets, competitors and industries.',
    'Understand business models, cost structures, pricing and strategies.',
    'Gain practical knowledge that can directly support your own business ideas.',
    'Explore real-world examples, teardowns, and business case studies.',
    'Develop a more structured, informed approach to everyday business decisions.',
    'Stay curious about emerging industries, global markets and opportunities.',
  ];

  const targetAudiences = [
    { title: 'Aspiring Entrepreneurs', desc: 'Exploring initial concepts & startup feasibility' },
    { title: 'People Exploring Ideas', desc: 'Evaluating market gaps before committing capital' },
    { title: 'Startup Founders', desc: 'Sharpening GTM, business models & unit economics' },
    { title: 'Small Business Owners', desc: 'Streamlining operations, pricing & local growth' },
    { title: 'Business & Management Students', desc: 'Connecting textbook theory with real-world practice' },
    { title: 'Business Analysts & Professionals', desc: 'Deepening analytical & strategic frameworks' },
    { title: 'Curious Minds', desc: 'Fascinated by how companies build, scale & endure' },
  ];

  const socialPlatforms = [
    {
      platform: 'Instagram',
      handle: '@biztattvaofficial',
      name: 'Instagram — BizTattva',
      description: 'Follow visual business explainers, educational carousels, business concepts, market discoveries and bite-sized insights.',
      url: 'https://www.instagram.com/biztattvaofficial/',
      cta: 'Follow on Instagram',
      icon: Instagram,
      accentColor: 'from-[#833AB4] via-[#FD1D1D] to-[#F77737]',
      badge: 'Visual Explainers & Carousels',
    },
    {
      platform: 'Facebook',
      handle: 'BizTattva Community',
      name: 'Facebook — BizTattva',
      description: 'Join our Facebook presence to explore business-related knowledge, updates, educational content and community discussions.',
      url: 'https://www.facebook.com/profile.php?id=61595766554674',
      cta: 'Connect on Facebook',
      icon: Facebook,
      accentColor: 'from-[#1877F2] to-[#0D5FD3]',
      badge: 'Articles & Community Updates',
    },
    {
      platform: 'YouTube',
      handle: '@biztattvaofficial',
      name: 'YouTube — BizTattva',
      description: 'Explore video-based learning, detailed business explanations, startup insights, market research, company breakdowns and educational content.',
      url: 'https://www.youtube.com/@biztattvaofficial',
      cta: 'Subscribe on YouTube',
      icon: Youtube,
      accentColor: 'from-[#FF0000] to-[#CC0000]',
      badge: 'Long-Form Teardowns & Deep Dives',
    },
  ];

  return (
    <section id="biztattva" className="py-20 bg-[#F5F7FA] border-b border-[#E3E8EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* SECTION HEADER & BRAND ETYMOLOGY */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white border border-[#E3E8EF] text-[#1B8A89] text-xs font-bold uppercase tracking-widest">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Beyond Consultancy · Educational Community</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#14243A] font-['Manrope'] tracking-tight leading-tight">
                Beyond Business Consulting, There's a Community Built Around Learning.
              </h2>
              <p className="text-base sm:text-lg text-[#344054] leading-relaxed">
                Introducing <strong className="text-[#14243A] font-semibold">BizTattva</strong> — an educational business-content platform and learning community created by Jatin Sharma to make foundational business wisdom accessible, practical, and intuitive.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                onClick={scrollToChannels}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#14243A] hover:bg-[#203B57] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-all shadow-md cursor-pointer group"
              >
                <span>Explore the BizTattva Community</span>
                <ArrowDown className="w-4 h-4 text-[#1B8A89] group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* ETYMOLOGY CARD */}
          <div className="bg-white border border-[#E3E8EF] rounded-2xl p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#E3E8EF]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#667085]">Word Part 1</div>
              <div className="text-2xl font-black text-[#14243A] font-['Manrope'] mt-1">Biz</div>
              <div className="text-xs font-semibold text-[#1B8A89] uppercase tracking-wide mt-1">= Business</div>
              <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                The commercial world, operations, models, and economic value creation.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#E3E8EF]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#667085]">Word Part 2</div>
              <div className="text-2xl font-black text-[#14243A] font-['Manrope'] mt-1">Tattva</div>
              <div className="text-xs font-semibold text-[#1B8A89] uppercase tracking-wide mt-1">= Essence / Principles</div>
              <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                Sanskrit for fundamental reality, elemental truth, and first principles.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#14243A] text-white border border-[#203B57]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#1B8A89]">Brand Synthesis</div>
              <div className="text-2xl font-black text-white font-['Manrope'] mt-1">BizTattva</div>
              <div className="text-xs font-semibold text-teal-300 uppercase tracking-wide mt-1">= The Essence of Business</div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Understanding the core principles behind how sustainable businesses work.
              </p>
            </div>
          </div>

          <div className="bg-white border-l-4 border-[#1B8A89] rounded-r-xl p-5 text-sm text-[#344054] leading-relaxed">
            BizTattva is built around the idea of understanding the core principles behind how businesses operate. It is a dedicated platform for exploring business concepts, understanding markets, discovering opportunities, analysing business models and learning how businesses are built, operated and grown. Its purpose is not simply to broadcast information—it aims to make business knowledge genuinely accessible, practical, interesting and easier to understand.
          </div>
        </div>

        {/* VISUAL COMMUNITY HERO BANNER */}
        <div className="rounded-2xl overflow-hidden border border-[#203B57] shadow-xl relative bg-[#14243A]">
          <img
            src={bizTattvaHero}
            alt="BizTattva Business Knowledge and Strategy Learning Community by Jatin Sharma"
            loading="lazy"
            decoding="async"
            width="1200"
            height="360"
            className="w-full max-h-[360px] object-cover object-center opacity-85 hover:opacity-95 transition-opacity"
          />
          <div className="p-6 sm:p-8 bg-[#14243A] text-white border-t border-[#203B57] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-[#1B8A89]">
                Interactive Knowledge Discovery
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-['Manrope'] text-white">
                Learn How Modern Companies Think, Build & Compete
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Deconstructing complex business jargon into clean visual explainers, unit economics teardowns, and actionable lessons for real-world builders.
              </p>
            </div>

            <button
              onClick={scrollToChannels}
              className="px-5 py-2.5 bg-[#1B8A89] hover:bg-[#167271] text-white text-xs font-semibold uppercase tracking-wider rounded transition-all cursor-pointer whitespace-nowrap shrink-0 shadow"
            >
              Join the Community
            </button>
          </div>
        </div>

        {/* 7 CONTENT DISCOVERY PILLARS */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
              Educational Curriculum
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#14243A] font-['Manrope']">
              What Can People Discover Through BizTattva?
            </h3>
            <p className="text-sm text-[#667085]">
              Seven dedicated content pillars exploring businesses from zero-stage ideation to scaled market operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {discoveryTopics.map((topic, idx) => {
              const Icon = topic.icon;
              return (
                <div
                  key={idx}
                  className={`bg-white border border-[#E3E8EF] rounded-xl p-6 hover:border-[#1B8A89] hover:shadow-md transition-all flex flex-col justify-between group ${
                    idx === 6 ? 'md:col-span-2 lg:col-span-1 xl:col-span-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] border border-[#E3E8EF] flex items-center justify-center text-[#1B8A89] group-hover:bg-[#14243A] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#667085] bg-[#F5F7FA] px-2 py-0.5 rounded">
                        {topic.number}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-[#14243A] font-['Manrope'] group-hover:text-[#1B8A89] transition-colors">
                      {topic.title}
                    </h4>

                    <ul className="space-y-2 text-xs text-[#667085]">
                      {topic.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-[#1B8A89] font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* VALUE / WHAT YOU GAIN + EDUCATIONAL NOTICE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Gains list */}
          <div className="lg:col-span-7 bg-white border border-[#E3E8EF] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
                Community Learning Outcomes
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#14243A] font-['Manrope']">
                What Will You Gain From Being Part of BizTattva?
              </h3>
              <p className="text-xs text-[#667085]">
                BizTattva helps sharpen commercial judgment and cultivate a disciplined analytical perspective.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {communityGains.map((gain, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F5F7FA] border border-[#E3E8EF] hover:border-[#1B8A89] transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1B8A89] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#344054] font-medium leading-relaxed">
                    {gain}
                  </span>
                </div>
              ))}
            </div>

            {/* EDUCATIONAL DISCLAIMER */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-[#344054] space-y-1">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Educational Platform Notice</span>
              </div>
              <p className="leading-relaxed text-[#667085] pl-6">
                BizTattva is strictly an educational and knowledge-sharing platform. Following its social media channels does not promise guaranteed business success, profits, funding, employment or personalised consulting. Individual consulting engagements are delivered solely via Analytics with Jatin through structured commercial contracts.
              </p>
            </div>
          </div>

          {/* WHO IS BIZTATTVA FOR? */}
          <div className="lg:col-span-5 bg-white border border-[#E3E8EF] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
                Target Community
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#14243A] font-['Manrope']">
                Who Is BizTattva For?
              </h3>
              <p className="text-xs text-[#667085]">
                Built for anyone who desires to understand business beyond the surface level.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              {targetAudiences.map((aud, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-[#F5F7FA] border border-[#E3E8EF] flex items-center justify-between gap-3 hover:bg-white hover:border-[#1B8A89] transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#1B8A89] shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#14243A] font-['Manrope']">
                        {aud.title}
                      </div>
                      <div className="text-[11px] text-[#667085]">
                        {aud.desc}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SOCIAL CHANNELS / EXPLORE THE BIZTATTVA COMMUNITY */}
        <div ref={communityChannelsRef} className="space-y-8 scroll-mt-28">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
              Connect & Learn
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#14243A] font-['Manrope']">
              Explore the BizTattva Community
            </h3>
            <p className="text-sm text-[#667085]">
              Discover visual carousels, video breakdowns, and open discussions across our official platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {socialPlatforms.map((soc, idx) => {
              const Icon = soc.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#E3E8EF] rounded-2xl p-6 sm:p-7 hover:border-[#1B8A89] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Subtle top accent gradient */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${soc.accentColor}`} />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between pt-1">
                      <div className="w-12 h-12 rounded-xl bg-[#F5F7FA] border border-[#E3E8EF] flex items-center justify-center text-[#14243A] group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6 text-[#14243A] group-hover:text-[#1B8A89] transition-colors" />
                      </div>
                      <span className="text-[11px] font-mono font-medium text-[#667085] bg-[#F5F7FA] px-2.5 py-1 rounded-full border border-[#E3E8EF]">
                        {soc.badge}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-[#14243A] font-['Manrope'] flex items-center gap-1.5">
                        {soc.name}
                      </h4>
                      <div className="text-xs font-mono text-[#1B8A89] mt-0.5">
                        {soc.handle}
                      </div>
                    </div>

                    <p className="text-xs text-[#667085] leading-relaxed">
                      {soc.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#E3E8EF]">
                    <a
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#14243A] hover:bg-[#1B8A89] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow cursor-pointer group-hover:shadow-md"
                    >
                      <span>{soc.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* COMMUNITY POSITIONING & CLOSING STATEMENT */}
        <div className="bg-[#14243A] text-white rounded-2xl p-8 sm:p-12 border border-[#203B57] shadow-xl text-center space-y-6">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
            The Learning Philosophy
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold font-['Manrope'] max-w-3xl mx-auto leading-tight text-white">
            "BizTattva is more than a content page. It's a growing learning community for people who want to understand business beyond the surface."
          </h3>

          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Our intention is to create a space where curiosity leads to learning, learning leads to better understanding, and better understanding supports more informed business thinking.
          </p>

          <div className="pt-4 border-t border-[#203B57] max-w-2xl mx-auto space-y-4">
            <div className="text-base font-extrabold text-[#1B8A89] tracking-widest uppercase">
              Explore. Understand. Build.
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Whether you're exploring your first business idea, building a startup, studying business or simply curious about how companies work, BizTattva invites you to keep learning and exploring with us.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.youtube.com/@biztattvaofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded bg-[#FF0000] hover:bg-[#CC0000] text-white text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center gap-1.5"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>YouTube Channel</span>
              </a>
              <a
                href="https://www.instagram.com/biztattvaofficial/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram Community</span>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61595766554674"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded bg-[#1877F2] hover:bg-[#0D5FD3] text-white text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center gap-1.5"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Facebook Page</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
