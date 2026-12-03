import React from 'react';
import { PageRoute } from '../types';
import { AppLink } from '../components/AppLink';
import { Breadcrumb } from '../components/Breadcrumb';
import { ArrowLeft, Compass, Briefcase, PhoneCall } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (page: PageRoute, slug?: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F5F7FA] min-h-screen">
      <div className="bg-white border-b border-[#E3E8EF]">
        <Breadcrumb
          items={[{ label: 'Page Not Found (404)' }]}
          onNavigate={onNavigate}
        />
      </div>

      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white border border-[#E3E8EF] rounded-xl p-8 sm:p-12 shadow-sm space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F5F7FA] border border-[#E3E8EF] text-xs font-mono font-bold uppercase tracking-widest text-[#1B8A89]">
              HTTP 404 · Page Not Found
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#14243A] font-['Manrope'] tracking-tight">
              This Page Could Not Be Found.
            </h1>

            <p className="text-sm sm:text-base text-[#344054] leading-relaxed max-w-xl mx-auto">
              The URL you requested does not match an active page or may have been moved. You can return to our main consultancy overview or explore our services and case studies below.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <AppLink
                page="home"
                onNavigate={onNavigate}
                className="px-6 py-3 bg-[#14243A] hover:bg-[#203B57] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#1B8A89]" />
                <span>Back to Home</span>
              </AppLink>

              <AppLink
                page="services"
                onNavigate={onNavigate}
                className="px-5 py-3 bg-[#F5F7FA] hover:bg-slate-200/70 text-[#14243A] border border-[#E3E8EF] text-xs sm:text-sm font-semibold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#1B8A89]" />
                <span>View Services</span>
              </AppLink>

              <AppLink
                page="portfolio"
                onNavigate={onNavigate}
                className="px-5 py-3 bg-[#F5F7FA] hover:bg-slate-200/70 text-[#14243A] border border-[#E3E8EF] text-xs sm:text-sm font-semibold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Briefcase className="w-4 h-4 text-[#1B8A89]" />
                <span>Case Studies</span>
              </AppLink>

              <AppLink
                page="contact"
                onNavigate={onNavigate}
                className="px-5 py-3 bg-[#1B8A89] hover:bg-[#167271] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Book Consultation</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
