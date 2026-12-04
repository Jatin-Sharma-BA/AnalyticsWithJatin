import React, { useState, useEffect } from 'react';
import { PageRoute, ConsultationInquiry } from '../types';
import { SERVICES_DATA } from '../data/servicesData';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Download,
  Copy,
  Check
} from 'lucide-react';

// ============================================================================
// WEB3FORMS ACCESS KEY CONFIGURATION (Recipient: analytics.jatin@gmail.com)
// ============================================================================
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'a5956115-c87c-4639-a509-2ab19fe6f62b';

interface ContactPageProps {
  initialSubject?: string;
  onNavigate: (page: PageRoute, slug?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialSubject, onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    businessEmail: '',
    contactNumber: '',
    companyName: '',
    website: '',
    clientCategory: 'Startup Founder' as ConsultationInquiry['clientCategory'],
    serviceOfInterest: initialSubject || '01 — Startup Idea Validation',
    businessChallenge: '',
    expectedTimeline: 'Within 2-4 weeks',
    budgetRange: 'Open to discussion',
    consent: false,
    _honeypot: '',
  });

  const [referenceId, setReferenceId] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [deliveryStatus, setDeliveryStatus] = useState<'dispatched' | 'saved_only'>('dispatched');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<ConsultationInquiry | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      const match = SERVICES_DATA.find((s) =>
        s.title.toLowerCase().includes(initialSubject.toLowerCase()) ||
        initialSubject.toLowerCase().includes(s.title.toLowerCase())
      );
      if (match) {
        setFormData((prev) => ({
          ...prev,
          serviceOfInterest: `${match.number} — ${match.title}`
        }));
      }
    }
  }, [initialSubject]);

  const sanitizeText = (input: string): string => {
    if (!input) return '';
    return input
      .replace(/<[^>]*>?/gm, '')
      .replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g, '')
      .trim();
  };

  const generateInquiryReferenceId = (): string => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `AWJ-${code}`;
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    const cleanName = sanitizeText(formData.name);
    if (!cleanName) {
      newErrors.name = 'Full name is required.';
    } else if (cleanName.length < 2) {
      newErrors.name = 'Please provide a valid full name (minimum 2 characters).';
    }

    const cleanEmail = formData.businessEmail.trim();
    if (!cleanEmail) {
      newErrors.businessEmail = 'Business email is required.';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(cleanEmail)) {
      newErrors.businessEmail = 'Please provide a valid business email address (e.g. name@company.com).';
    }

    const cleanPhone = sanitizeText(formData.contactNumber);
    const phoneDigitsCount = (cleanPhone.match(/\d/g) || []).length;
    if (!cleanPhone) {
      newErrors.contactNumber = 'Contact number is required.';
    } else if (phoneDigitsCount < 7 || !/^[+\d\s().-]+$/.test(cleanPhone)) {
      newErrors.contactNumber = 'Please enter a valid phone number with country/area code (e.g. +91 9517340696).';
    }

    const cleanCompany = sanitizeText(formData.companyName);
    if (!cleanCompany) {
      newErrors.companyName = 'Company / venture name is required.';
    } else if (cleanCompany.length < 2) {
      newErrors.companyName = 'Please enter a valid company name (minimum 2 characters).';
    }

    if (!formData.clientCategory) {
      newErrors.clientCategory = 'Please select your client category.';
    }

    if (!formData.serviceOfInterest) {
      newErrors.serviceOfInterest = 'Please select a service of interest.';
    }

    const cleanChallenge = sanitizeText(formData.businessChallenge);
    if (!cleanChallenge || cleanChallenge.length < 20) {
      newErrors.businessChallenge = 'Please describe your business challenge in greater detail (minimum 20 characters).';
    }

    if (!formData.expectedTimeline) {
      newErrors.expectedTimeline = 'Please select an expected project timeline.';
    }

    if (!formData.consent) {
      newErrors.consent = 'Please confirm consent to proceed with consultation scheduling.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildMailtoHref = (inquiry: ConsultationInquiry) => {
    const subject = `[${inquiry.id}] Consultation Enquiry: ${inquiry.companyName} — ${inquiry.serviceOfInterest}`;
    const body = [
      `Reference ID: ${inquiry.id}`,
      `Full Name: ${inquiry.name}`,
      `Business Email: ${inquiry.businessEmail}`,
      `Contact Number: ${inquiry.contactNumber}`,
      `Company / Venture: ${inquiry.companyName}`,
      inquiry.website ? `Website: ${inquiry.website}` : null,
      `Client Category: ${inquiry.clientCategory}`,
      `Service of Interest: ${inquiry.serviceOfInterest}`,
      `Expected Timeline: ${inquiry.expectedTimeline}`,
      `Advisory Budget: ${inquiry.budgetRange || 'Open to discussion'}`,
      '',
      'Primary Business Challenge & Goals:',
      inquiry.businessChallenge,
      '',
      `Submitted At: ${new Date(inquiry.createdAt).toLocaleString()}`
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    return `mailto:analytics.jatin@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData._honeypot) {
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const uniqueId = referenceId || generateInquiryReferenceId();
    setReferenceId(uniqueId);

    const cleanName = sanitizeText(formData.name);
    const cleanEmail = formData.businessEmail.trim().toLowerCase();
    const cleanPhone = sanitizeText(formData.contactNumber);
    const cleanCompany = sanitizeText(formData.companyName);
    const cleanWebsite = formData.website ? sanitizeText(formData.website) : '';
    const cleanService = sanitizeText(formData.serviceOfInterest);
    const cleanChallenge = sanitizeText(formData.businessChallenge);
    const cleanTimeline = sanitizeText(formData.expectedTimeline);
    const cleanBudget = sanitizeText(formData.budgetRange || 'Open to discussion');
    const createdAt = new Date().toISOString();

    const accessKey = WEB3FORMS_ACCESS_KEY.trim();

    const formPayload = new FormData();
    formPayload.append('access_key', accessKey);
    formPayload.append('subject', `[${uniqueId}] New Consultation Enquiry — ${cleanCompany} (${cleanService})`);
    formPayload.append('from_name', `${cleanName} (${cleanCompany})`);
    formPayload.append('replyto', cleanEmail);
    formPayload.append('Reference ID', uniqueId);
    formPayload.append('name', cleanName);
    formPayload.append('email', cleanEmail);
    formPayload.append('Contact Number', cleanPhone);
    formPayload.append('Company / Venture', cleanCompany);
    formPayload.append('Website', cleanWebsite || 'Not provided');
    formPayload.append('Client Category', formData.clientCategory);
    formPayload.append('Service of Interest', cleanService);
    formPayload.append('Expected Timeline', cleanTimeline);
    formPayload.append('Advisory Budget', cleanBudget);
    formPayload.append('message', cleanChallenge);
    formPayload.append('Consent Confirmed', formData.consent ? 'Yes' : 'No');
    formPayload.append('Recipient Target', 'analytics.jatin@gmail.com');
    formPayload.append('Submission Timestamp', createdAt);

    const sanitizedInquiry: ConsultationInquiry = {
      id: uniqueId,
      name: cleanName,
      businessEmail: cleanEmail,
      contactNumber: cleanPhone,
      companyName: cleanCompany,
      website: cleanWebsite || undefined,
      clientCategory: formData.clientCategory,
      serviceOfInterest: cleanService,
      businessChallenge: cleanChallenge,
      expectedTimeline: cleanTimeline,
      budgetRange: cleanBudget,
      consent: formData.consent,
      createdAt
    };

    try {
      const stored = localStorage.getItem('awj_consultation_inquiries');
      const list = stored ? JSON.parse(stored) : [];
      list.unshift(sanitizedInquiry);
      localStorage.setItem('awj_consultation_inquiries', JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formPayload
      });

      const result = await response.json().catch(() => null);
      const isWeb3FormsSuccess =
        response.ok && (result?.success === true || result?.success === 'true');

      if (isWeb3FormsSuccess) {
        setDeliveryStatus('dispatched');
        setIsSubmitted(true);
        setSubmittedInquiry(sanitizedInquiry);
        setSubmitError(null);
        window.scrollTo({ top: 120, behavior: 'smooth' });
      } else {
        const message = typeof result?.message === 'string' ? result.message : '';
        setDeliveryStatus('saved_only');
        setIsSubmitted(true);
        setSubmittedInquiry(sanitizedInquiry);
        setSubmitError(
          message
            ? `${message} (Reference ID: ${uniqueId})`
            : `Unable to dispatch automatically right now (Reference ID: ${uniqueId}).`
        );
      }
    } catch (error) {
      console.error('Submission error:', error);
      setDeliveryStatus('saved_only');
      setIsSubmitted(true);
      setSubmittedInquiry(sanitizedInquiry);
      setSubmitError(
        `Network issue while sending to Web3Forms (Reference ID: ${uniqueId}). You can send via email app below.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeInquiry: ConsultationInquiry | null =
    submittedInquiry ||
    (isSubmitted && referenceId
      ? {
          id: referenceId,
          name: formData.name,
          businessEmail: formData.businessEmail.trim().toLowerCase(),
          contactNumber: formData.contactNumber,
          companyName: formData.companyName,
          website: formData.website || undefined,
          clientCategory: formData.clientCategory,
          serviceOfInterest: formData.serviceOfInterest,
          businessChallenge: formData.businessChallenge,
          expectedTimeline: formData.expectedTimeline,
          budgetRange: formData.budgetRange || 'Open to discussion',
          consent: formData.consent,
          createdAt: new Date().toISOString()
        }
      : null);

  const handleCopySummary = () => {
    const target = activeInquiry;
    if (!target) return;
    const text = `CONSULTATION INQUIRY REFERENCE: ${target.id}
Client: ${target.name} (${target.companyName})
Email: ${target.businessEmail} | Phone: ${target.contactNumber}
Category: ${target.clientCategory}
Service: ${target.serviceOfInterest}
Timeline: ${target.expectedTimeline} | Budget: ${target.budgetRange || 'Open'}
Challenge Summary:
${target.businessChallenge}
Target Recipient: analytics.jatin@gmail.com (+91 9517340696)
Submitted At: ${new Date(target.createdAt).toLocaleString()}`;

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  const handleDownloadSummary = () => {
    const target = activeInquiry;
    if (!target) return;
    const text = `ANALYTICS WITH JATIN - CONSULTATION INQUIRY SUMMARY
Reference ID: ${target.id}
Date: ${new Date(target.createdAt).toLocaleString()}
Target Email Endpoint: analytics.jatin@gmail.com

Full Name: ${target.name}
Business Email: ${target.businessEmail}
Contact Number: ${target.contactNumber}
Company Name: ${target.companyName}
Website: ${target.website || 'N/A'}
Client Category: ${target.clientCategory}
Service of Interest: ${target.serviceOfInterest}
Expected Timeline: ${target.expectedTimeline}
Budget Range: ${target.budgetRange || 'Open to discussion'}

Business Challenge:
${target.businessChallenge}`;

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Consultation-Inquiry-${target.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen">
      <div className="bg-white border-b border-[#E3E8EF]">
        <Breadcrumb
          items={[{ label: 'Contact & Consultation', page: 'contact' }]}
          onNavigate={onNavigate}
        />
      </div>

      <section className="bg-[#14243A] text-white py-14 lg:py-18 border-b border-[#203B57]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1B8A89]">
              Client Engagement & Advisory Enquiries
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Manrope'] tracking-tight">
              Let's Discuss Your Business Needs.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Whether you are evaluating a new venture, structuring a 0-to-1 launch, diagnosing margin leakage, or building executive dashboards, we provide a structured consultation to scope your priorities.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#E3E8EF] rounded-lg p-7 shadow-xs space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#14243A] font-['Manrope']">
                  Direct Contact Information
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Reach out directly for urgent advisory requirements or institutional inquiries.
                </p>
              </div>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded border border-[#E3E8EF]">
                  <Mail className="w-4 h-4 text-[#1B8A89] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">Direct Email:</span>
                    <a
                      href="mailto:analytics.jatin@gmail.com"
                      className="text-[#14243A] hover:text-[#1B8A89] transition-colors font-medium"
                    >
                      analytics.jatin@gmail.com
                    </a>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Response within 24 business hours
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded border border-[#E3E8EF]">
                  <Phone className="w-4 h-4 text-[#1B8A89] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">Direct Contact:</span>
                    <a
                      href="tel:+919517340696"
                      className="text-[#14243A] hover:text-[#1B8A89] transition-colors font-medium"
                    >
                      +91 9517340696
                    </a>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Mon - Sat, 9:00 AM - 7:00 PM IST
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded border border-[#E3E8EF]">
                  <MapPin className="w-4 h-4 text-[#1B8A89] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">Advisory Headquarters:</span>
                    <span className="text-slate-700">India</span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Structured remote engagements available globally
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded border border-[#E3E8EF]">
                  <Linkedin className="w-4 h-4 text-[#1B8A89] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">Professional Network:</span>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1B8A89] hover:underline font-medium"
                    >
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 bg-white border border-[#E3E8EF] rounded-lg shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
                <ShieldCheck className="w-4 h-4 text-[#1B8A89]" />
                Confidentiality & Compliance
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                All client discussions and business records are held in strict confidence. We do not provide legal, tax, regulated investment, or statutory audit advisory.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {activeInquiry ? (
              <div
                className={`bg-white border rounded-lg p-8 shadow-sm space-y-6 ${
                  deliveryStatus === 'dispatched' ? 'border-emerald-300' : 'border-amber-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                      deliveryStatus === 'dispatched'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {deliveryStatus === 'dispatched' ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <AlertCircle className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${
                        deliveryStatus === 'dispatched' ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {deliveryStatus === 'dispatched'
                        ? 'Inquiry Dispatched Successfully'
                        : 'Inquiry Saved — Action Required to Send'}
                    </div>
                    <h3 className="text-xl font-bold text-[#14243A] font-['Manrope']">
                      {deliveryStatus === 'dispatched'
                        ? 'Consultation Request Confirmed'
                        : 'Consultation Summary Ready'}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Inquiry Reference ID:{' '}
                      <strong className="font-mono text-[#1B8A89] text-sm">{activeInquiry.id}</strong>
                    </p>
                  </div>
                </div>

                {submitError && deliveryStatus !== 'dispatched' && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-900">
                    {submitError}
                  </div>
                )}

                <div className="bg-[#F5F7FA] border border-[#E3E8EF] rounded-lg p-5 space-y-3 text-xs text-slate-700">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[11px]">Client Name & Venture:</span>
                      <span className="font-semibold text-slate-800">{activeInquiry.name}</span> ·{' '}
                      <span className="text-slate-700">{activeInquiry.companyName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Client Category:</span>
                      <span className="font-semibold text-slate-800">{activeInquiry.clientCategory}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Contact Details:</span>
                      <span className="text-slate-800 font-medium">{activeInquiry.businessEmail}</span>
                      <span className="block text-slate-600">{activeInquiry.contactNumber}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Service of Interest:</span>
                      <span className="font-semibold text-[#14243A]">{activeInquiry.serviceOfInterest}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#E3E8EF]">
                    <span className="text-slate-400 block text-[11px] uppercase tracking-wider mb-1">
                      Business Challenge Overview:
                    </span>
                    <p className="text-slate-800 bg-white p-3 rounded border border-[#E3E8EF] leading-relaxed italic">
                      "{activeInquiry.businessChallenge}"
                    </p>
                  </div>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedSummary ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedSummary ? 'Copied to Clipboard' : 'Copy Summary'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Receipt (.txt)
                  </button>
                  <a
                    href={buildMailtoHref(activeInquiry)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#1B8A89]" />
                    Email Direct Copy
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setSubmittedInquiry(null);
                      setReferenceId('');
                    }}
                    className="px-4 py-2 bg-[#14243A] hover:bg-[#1E3554] text-white text-xs font-semibold rounded transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleFormSubmit}
                noValidate
                className="bg-white border border-[#E3E8EF] rounded-lg p-7 sm:p-8 shadow-xs space-y-6"
              >
                <div>
                  <h2 className="text-xl font-bold text-[#14243A] font-['Manrope']">
                    Consultation Request Form
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Share your project context and goals. Queries are sent directly to analytics.jatin@gmail.com.
                  </p>
                </div>

                <input
                  type="text"
                  name="_honeypot"
                  value={formData._honeypot}
                  onChange={(e) => setFormData({ ...formData, _honeypot: e.target.value })}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-800 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] focus:outline-none focus:border-[#1B8A89]"
                    />
                    {errors.name && <p className="text-rose-600 text-[11px] mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-800 mb-1.5">Business Email *</label>
                    <input
                      type="email"
                      value={formData.businessEmail}
                      onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] focus:outline-none focus:border-[#1B8A89]"
                    />
                    {errors.businessEmail && (
                      <p className="text-rose-600 text-[11px] mt-1">{errors.businessEmail}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-800 mb-1.5">Contact Number *</label>
                    <input
                      type="tel"
                      value={formData.contactNumber}
                      onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                      placeholder="+91 9517340696"
                      className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] focus:outline-none focus:border-[#1B8A89]"
                    />
                    {errors.contactNumber && (
                      <p className="text-rose-600 text-[11px] mt-1">{errors.contactNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-800 mb-1.5">Company / Venture *</label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="Company or startup name"
                      className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] focus:outline-none focus:border-[#1B8A89]"
                    />
                    {errors.companyName && (
                      <p className="text-rose-600 text-[11px] mt-1">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-800 mb-1.5">Website (Optional)</label>
                    <input
                      type="text"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      placeholder="https://example.com"
                      className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] focus:outline-none focus:border-[#1B8A89]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-800 mb-1.5">Service of Interest *</label>
                    <select
                      value={formData.serviceOfInterest}
                      onChange={(e) => setFormData({ ...formData, serviceOfInterest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] bg-white focus:outline-none focus:border-[#1B8A89]"
                    >
                      {SERVICES_DATA.map((service) => {
                        const label = `${service.number} — ${service.title}`;
                        return (
                          <option key={service.id} value={label}>
                            {label}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-800 mb-1.5">Expected Timeline *</label>
                    <select
                      value={formData.expectedTimeline}
                      onChange={(e) => setFormData({ ...formData, expectedTimeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] bg-white focus:outline-none focus:border-[#1B8A89]"
                    >
                      <option value="Immediate / Urgent">Immediate / Urgent</option>
                      <option value="Within 2-4 weeks">Within 2-4 weeks</option>
                      <option value="Within 1-2 months">Within 1-2 months</option>
                      <option value="Exploratory">Exploratory</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-800 mb-1.5">Advisory Budget</label>
                    <input
                      type="text"
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      placeholder="Open to discussion"
                      className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] focus:outline-none focus:border-[#1B8A89]"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block font-semibold text-slate-800 mb-1.5">
                    Business Challenge & Goals *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.businessChallenge}
                    onChange={(e) => setFormData({ ...formData, businessChallenge: e.target.value })}
                    placeholder="Briefly describe your current situation, objectives, or analytics/strategy requirement (at least 20 characters)..."
                    className="w-full px-3.5 py-2.5 rounded border border-[#CBD5E1] focus:outline-none focus:border-[#1B8A89]"
                  />
                  {errors.businessChallenge && (
                    <p className="text-rose-600 text-[11px] mt-1">{errors.businessChallenge}</p>
                  )}
                </div>

                <div className="text-xs">
                  <label className="flex items-start gap-2.5 cursor-pointer text-slate-700">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 rounded border-[#CBD5E1] text-[#1B8A89] focus:ring-[#1B8A89]"
                    />
                    <span>
                      I agree to share these details for consultation scheduling and acknowledge that inquiries are sent to analytics.jatin@gmail.com. *
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-rose-600 text-[11px] mt-1">{errors.consent}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-6 bg-[#14243A] hover:bg-[#1E3554] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider rounded transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Sending Inquiry...' : 'Submit Consultation Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
