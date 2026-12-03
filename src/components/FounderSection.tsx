import React from 'react';
import { PageRoute } from '../types';
import {
  Compass,
  Search,
  BarChart3,
  Lightbulb,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Target,
  FileSpreadsheet,
  BrainCircuit,
  Eye,
  BookOpen,
  Layers,
  Award,
  ClipboardCheck,
  Globe,
  Workflow,
  Send
} from 'lucide-react';
import founderImage from '../assets/images/jatin_sharma_founder.jpeg';
import { AppLink } from './AppLink';

interface FounderSectionProps {
  onNavigate: (page: PageRoute, slug?: string) => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ onNavigate }) => {
  const workingAreas = [
    {
      title: 'Business Analysis & Requirements Understanding',
      icon: ClipboardCheck,
    },
    {
      title: 'Business Strategy & Planning',
      icon: Target,
    },
    {
      title: 'Market Research & Competitive Analysis',
      icon: TrendingUp,
    },
    {
      title: 'Startup Ideas & Business Model Evaluation',
      icon: Lightbulb,
    },
    {
      title: 'Business Opportunities & Market Intelligence',
      icon: Globe,
    },
    {
      title: 'Business Operations & Process Improvement',
      icon: Workflow,
    },
    {
      title: 'Go-to-Market Planning',
      icon: Send,
    },
    {
      title: 'Analytics, Research & Data-Driven Decision-Making',
      icon: BarChart3,
    },
    {
      title: 'Execution Planning & Growth Strategies',
      icon: Layers,
    },
  ];

  const approachSteps = [
    {
      step: '01',
      title: 'Understand',
      description: 'Understand the business, its challenges, goals and requirements.',
      icon: Eye,
      detail: 'Deep dive into current operating conditions, founder intent, pain points, and core objectives.'
    },
    {
      step: '02',
      title: 'Research',
      description: 'Explore the market, industry, competitors, customers and available opportunities.',
      icon: Search,
      detail: 'Rigorous factual grounding using secondary data, industry benchmarks, and commercial landscapes.'
    },
    {
      step: '03',
      title: 'Analyse',
      description: 'Evaluate information, identify gaps and understand the underlying business problem.',
      icon: BarChart3,
      detail: 'Dissect unit economics, process bottlenecks, and operational trade-offs to pinpoint root causes.'
    },
    {
      step: '04',
      title: 'Strategise',
      description: 'Develop structured, research-backed strategies and practical recommendations.',
      icon: Lightbulb,
      detail: 'Formulate coherent positioning, pricing frameworks, and phased execution roadmaps.'
    },
    {
      step: '05',
      title: 'Execute',
      description: 'Translate ideas and strategies into actionable plans and next steps.',
      icon: Target,
      detail: 'Deliver clear SOPs, financial models, milestone trackers, and decision frameworks ready for rollout.'
    },
  ];

  const values = [
    {
      title: 'Curiosity',
      principle: 'Always explore, question and learn.',
      description: 'Never settling for surface explanations. Digging into the mechanics of how and why businesses succeed.',
      icon: Compass,
    },
    {
      title: 'Research',
      principle: 'Make decisions based on understanding and evidence.',
      description: 'Anchoring strategy in market data, verified customer behavior, and transparent commercial realities.',
      icon: Search,
    },
    {
      title: 'Clarity',
      principle: 'Convert complex business challenges into structured thinking.',
      description: 'Stripping away jargon to deliver clean, logical frameworks that founders and teams can readily act upon.',
      icon: BrainCircuit,
    },
    {
      title: 'Practicality',
      principle: 'Focus on useful insights and actionable solutions.',
      description: 'Prioritising operational utility over theoretical slides. If it cannot be executed, it does not leave our desk.',
      icon: Layers,
    },
    {
      title: 'Continuous Learning',
      principle: 'Keep exploring new industries, business models and opportunities.',
      description: 'Constantly investigating emerging sectors, shifting distribution models, and evolving consumer trends.',
      icon: BookOpen,
    },
    {
      title: 'Value Creation',
      principle: 'Help businesses and entrepreneurs make more informed decisions.',
      description: 'Measuring advisory success by the lasting economic resilience and clarity created for clients.',
      icon: Award,
    },
  ];

  return (
    <section id="founder-profile" className="py-20 bg-white border-b border-[#E3E8EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* SECTION HEADER */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F5F7FA] border border-[#E3E8EF] text-[#1B8A89] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Person Behind Analytics with Jatin</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#14243A] font-['Manrope'] tracking-tight leading-tight">
            Meet the Mind Behind Analytics with Jatin
          </h2>

          <p className="text-lg sm:text-xl font-medium text-[#203B57] leading-relaxed">
            A Curious Mind. A Business-Oriented Approach. A Passion for Turning Ideas into Action.
          </p>
        </div>

        {/* FOUNDER PROFILE & JOURNEY GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Founder Portrait & Working Areas */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#E3E8EF] shadow-xl bg-[#14243A] group">
              <div className="relative overflow-hidden bg-slate-900">
                <img
                  src={founderImage}
                  alt="Jatin Sharma - Founder and Principal Consultant at Analytics with Jatin"
                  loading="lazy"
                  decoding="async"
                  width="480"
                  height="600"
                  className="w-full aspect-[4/5] object-cover object-[center_22%] group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14243A] via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14243A]/85 backdrop-blur-md border border-white/15 text-white text-[11px] font-bold tracking-wider uppercase shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#1B8A89] animate-pulse"></span>
                    Founder
                  </span>
                </div>
              </div>

              <div className="p-6 bg-[#14243A] text-white border-t border-[#203B57]">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold font-['Manrope'] tracking-tight text-white">
                    Jatin Sharma
                  </h3>
                  <span className="text-xs font-semibold text-[#1B8A89] uppercase tracking-wider">
                    Founder
                  </span>
                </div>
                <div className="text-xs font-medium text-slate-300 mt-1">
                  Founder & Business Analyst · Analytics with Jatin
                </div>
                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  Dedicated to understanding businesses, exploring opportunities, analysing markets, solving operational challenges, and helping transform ideas into structured, defensible plans.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Authentic Journey Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-[#F5F7FA] border-l-4 border-[#1B8A89] rounded-r-xl p-6 sm:p-8 space-y-5">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
                My Journey
              </div>
              
              <div className="space-y-4 text-base text-[#344054] leading-relaxed font-normal">
                <p>
                  "My journey has been shaped by curiosity, exploration and a desire to understand how businesses actually work.
                </p>
                <p>
                  I started working at an early age and gradually got the opportunity to explore different business environments. Through these experiences, I developed an interest in startups, businesses, markets, business models and the challenges involved in building and growing an organisation.
                </p>
                <p>
                  Over time, I became increasingly interested in understanding not just what businesses do, but why they do it, how they operate, what opportunities they pursue and how better research, planning and decisions can make a difference.
                </p>
                <p className="font-medium text-[#14243A]">
                  This curiosity gradually developed into a professional interest in business analysis, market research, strategy and execution."
                </p>
              </div>

              <div className="pt-2 text-xs text-[#667085] italic border-t border-[#E3E8EF]">
                — Jatin Sharma, Founder & Principal Advisory
              </div>
            </div>

            {/* Core Philosophy Callout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-lg border border-[#E3E8EF] bg-white hover:border-[#1B8A89] transition-all">
                <div className="text-xs font-bold uppercase tracking-wider text-[#14243A] mb-1">
                  Root Cause Diagnostics
                </div>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Looking beyond symptoms—examining cost structures, customer friction, and channel economics to reveal the real commercial levers.
                </p>
              </div>

              <div className="p-5 rounded-lg border border-[#E3E8EF] bg-white hover:border-[#1B8A89] transition-all">
                <div className="text-xs font-bold uppercase tracking-wider text-[#14243A] mb-1">
                  Defensible Execution
                </div>
                <p className="text-xs text-[#667085] leading-relaxed">
                  No vague abstractions. Every strategy translates directly into operating roadmaps, clear milestone cadence, and actionable team workflows.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* PROFESSIONAL FOCUS & WORKING AREAS */}
        <div className="space-y-8 pt-4">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
              Areas of Specialisation
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#14243A] font-['Manrope']">
              Professional Focus & Working Areas
            </h3>
            <p className="text-sm text-[#667085]">
              Core strategic and analytical disciplines where Analytics with Jatin delivers research-grounded insight and actionable execution plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full">
            {workingAreas.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#F8FAFC] hover:bg-white border border-[#E3E8EF] hover:border-[#1B8A89] rounded-xl p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-4 group cursor-default min-h-[82px]"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#E3E8EF] flex items-center justify-center text-[#1B8A89] group-hover:bg-[#14243A] group-hover:border-[#14243A] group-hover:text-white transition-all duration-200 shrink-0 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-[#14243A] font-['Manrope'] leading-snug group-hover:text-[#1B8A89] transition-colors">
                      {item.title}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* WORKING PHILOSOPHY & APPROACH */}
        <div className="space-y-8 pt-4">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
              Working Philosophy
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#14243A] font-['Manrope']">
              My Approach to Solving Business Problems
            </h3>
            <p className="text-sm text-[#667085]">
              A structured 5-stage progression designed to transition seamlessly from open business questions to confident commercial execution.
            </p>
            <div className="inline-flex items-center justify-center gap-2 pt-2 text-xs font-bold text-[#14243A] bg-[#F5F7FA] px-4 py-2 rounded-full border border-[#E3E8EF]">
              <span className="text-[#1B8A89]">Understand</span>
              <span>→</span>
              <span className="text-[#1B8A89]">Research</span>
              <span>→</span>
              <span className="text-[#1B8A89]">Analyse</span>
              <span>→</span>
              <span className="text-[#1B8A89]">Strategise</span>
              <span>→</span>
              <span className="text-[#1B8A89]">Execute</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {approachSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#E3E8EF] rounded-xl p-5 hover:border-[#1B8A89] hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#1B8A89] bg-[#1B8A89]/10 px-2.5 py-1 rounded">
                        {item.step}
                      </span>
                      <Icon className="w-4 h-4 text-[#667085] group-hover:text-[#1B8A89] transition-colors" />
                    </div>
                    <h4 className="text-base font-bold text-[#14243A] font-['Manrope']">
                      {item.title}
                    </h4>
                    <p className="text-xs font-semibold text-[#203B57] leading-snug">
                      {item.description}
                    </p>
                    <p className="text-[11px] text-[#667085] leading-relaxed pt-1">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* VISION & VALUES */}
        <div className="space-y-8 pt-4">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
              Guiding Principles
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#14243A] font-['Manrope']">
              My Vision and Values
            </h3>
            <p className="text-sm text-[#667085]">
              Core commitments that govern every engagement, analytical assessment, and strategic recommendation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#F5F7FA] border border-[#E3E8EF] rounded-xl p-6 hover:bg-white hover:border-[#1B8A89] hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#E3E8EF] flex items-center justify-center text-[#1B8A89] group-hover:bg-[#14243A] group-hover:text-white transition-colors shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#14243A] font-['Manrope']">
                        {val.title}
                      </h4>
                      <div className="text-xs font-semibold text-[#1B8A89]">
                        {val.principle}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#667085] leading-relaxed pl-12">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CLOSING FOUNDER STATEMENT & CTA */}
        <div className="bg-[#14243A] rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl border border-[#203B57]">
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
              The Core Commitment
            </div>
            
            <blockquote className="text-lg sm:text-2xl font-bold font-['Manrope'] text-white leading-relaxed">
              "I believe better businesses begin with better understanding. My goal is to bring clarity to business ideas, uncover opportunities through research and help turn strategic thinking into practical action."
            </blockquote>
            
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <AppLink
                page="contact"
                onNavigate={onNavigate}
                className="w-full sm:w-auto px-7 py-3.5 bg-[#1B8A89] hover:bg-[#167271] active:scale-[0.98] text-white text-xs font-semibold uppercase tracking-wider rounded transition-all shadow cursor-pointer whitespace-nowrap inline-block text-center"
              >
                Discuss Your Business Priorities
              </AppLink>
              <AppLink
                page="services"
                onNavigate={onNavigate}
                className="w-full sm:w-auto px-6 py-3.5 border border-slate-600 hover:border-slate-400 hover:bg-white/5 active:scale-[0.98] text-white text-xs font-medium uppercase tracking-wider rounded transition-all cursor-pointer whitespace-nowrap inline-block text-center"
              >
                Explore Consulting Services
              </AppLink>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
