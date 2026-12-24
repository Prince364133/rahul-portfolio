import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'refund-policy';
  onNavigate: (path: string) => void;
}

export const LegalPageView: React.FC<LegalPageProps> = ({ type, onNavigate }) => {
  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const title =
    type === 'privacy'
      ? 'Privacy Policy'
      : type === 'terms'
      ? 'Terms & Conditions'
      : 'Refund & Cancellation Policy';

  return (
    <div className="min-h-screen bg-[#050810] text-white">
      <header className="px-5 pb-12 pt-24 sm:px-8 sm:pt-28 md:pt-32">
        <div className="mx-auto max-w-[920px]">
          <a
            className="inline-flex items-center gap-1.5 label-ui text-[11px] uppercase tracking-[0.12em] text-[#BAE6FF] hover:text-white"
            href="/"
            onClick={(e) => handleNav(e, '/')}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </a>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/[0.12] px-3 py-1 label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
            <ShieldCheck className="h-3.5 w-3.5" /> Last updated: December 24, 2026
          </div>
          <h1 className="hero-heading mt-3 text-3xl font-black uppercase sm:text-5xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#CBD5E1]">
            {rahulProfile.fullName} (@{rahulProfile.brandHandle}) · https://rahuladsfixer.online
          </p>
        </div>
      </header>

      <section
        className="rounded-t-[40px] px-5 py-14 text-[#0F172A] sm:rounded-t-[50px] sm:px-8"
        style={{ background: 'var(--surface)' }}
      >
        <article className="mx-auto max-w-[920px] space-y-6 rounded-[24px] border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-8">
          {type === 'privacy' && (
            <>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">1. Information We Collect</h2>
                <p className="mt-2">
                  When you submit an inquiry, open a WhatsApp consultation, or initiate checkout via 180pay on rahuladsfixer.online, we collect only the contact details you voluntarily provide (name, email address, phone/WhatsApp number, and business or ad niche notes).
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">2. How We Use Information</h2>
                <p className="mt-2">
                  We use your information strictly to deliver requested Meta Ads audits, Lead Generation or Sales Generation engagements, Server-Side CAPI setup, Masterclass enrollment support, and direct client communication. We never sell or rent personal data to third parties.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">3. Ad Platform &amp; Payment Partners</h2>
                <p className="mt-2">
                  All ad spend is billed directly from your own Meta/Google ad accounts. Checkout sessions initiated through the 180pay SDK are handled by the payment processor under their respective security and privacy terms. Client-side UTM parameters may be stored in session storage solely to attribute inquiries accurately.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">4. Client Data &amp; Account Security</h2>
                <p className="mt-2">
                  Access to Meta Business Managers and ad accounts should always be granted through official Partner Access or scoped user roles rather than sharing raw personal passwords. Contact us anytime to request deletion of your inquiry data.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">5. Contact</h2>
                <p className="mt-2">
                  For privacy requests, email{' '}
                  <a className="font-bold text-blue-700 hover:underline" href={`mailto:${rahulProfile.email}`}>
                    {rahulProfile.email}
                  </a>{' '}
                  or message WhatsApp {rahulProfile.phone}.
                </p>
              </div>
            </>
          )}

          {type === 'terms' && (
            <>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">1. Scope of Services</h2>
                <p className="mt-2">
                  Rahul Mishra (@RahulAdsFixer) provides Meta &amp; Google Ads management, Server-Side Meta CAPI setup, CRO landing page guidance, creative scripting, policy compliance audits, and educational training through rahuladsfixer.online.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">2. Client Account Ownership &amp; Ad Spend</h2>
                <p className="mt-2">
                  Clients retain 100% ownership of their Business Managers, ad accounts, pixels, domains, landing pages, and lead databases. Direct advertising spend is paid separately by the client directly to Meta, Google, or other ad networks.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">3. Milestone Billing Terms</h2>
                <p className="mt-2">
                  Lead Generation (₹16,000 / $189) and Sales Generation (₹21,000 / $249) packages follow a 50/50 split: 50% payable prior to onboarding/audit kickoff and the remaining 50% payable after 15 days of delivery.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">4. Advertising Policy &amp; Results Disclaimer</h2>
                <p className="mt-2">
                  No external consultant or agency controls final automated or manual review decisions made by Meta, Google, or other platforms. We do not guarantee specific rankings, instant unbans, or fixed ROAS figures; historical case study metrics reflect specific client campaigns and do not guarantee future outcomes. Clients remain responsible for statutory product compliance (FSSAI, AYUSH, ASCI, SEBI, DPDP Act 2025, and applicable local laws).
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">5. Educational Course License</h2>
                <p className="mt-2">
                  The ₹999 ($12) Masterclass grants one personal, non-transferable lifetime educational license. Technical edge filtering and routing modules cover bot/spy-tool defense, HTTP 200 architecture, and policy-safe compliance frameworks; learners remain solely responsible for lawful, policy-compliant implementation.
                </p>
              </div>
            </>
          )}

          {type === 'refund-policy' && (
            <>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">1. Masterclass Course (₹999 / $12)</h2>
                <p className="mt-2">
                  We offer a <strong>7-day transparent refund window</strong> from the date of enrollment provided less than 20% of the course modules have been accessed or consumed. To request a refund, email{' '}
                  <a className="font-bold text-blue-700 hover:underline" href={`mailto:${rahulProfile.email}`}>
                    {rahulProfile.email}
                  </a>{' '}
                  with your payment reference and registered email/WhatsApp number.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">2. Done-For-You Growth Services</h2>
                <p className="mt-2">
                  Because Lead Generation (₹16,000 / $189) and Sales Generation (₹21,000 / $249) involve immediate forensic audits, Server-Side CAPI engineering, and creative scripting during Week 1, the initial 50% onboarding milestone covers active labor and setup once work begins. The remaining 50% milestone is billed only after 15 days of execution. If you wish to cancel prior to kickoff, contact us immediately on WhatsApp ({rahulProfile.phone}).
                </p>
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">3. Third-Party Ad Spend</h2>
                <p className="mt-2">
                  Advertising budgets paid directly to Meta, Google, or other ad platforms are governed solely by those platforms&apos; billing policies and cannot be refunded by RahulAdsFixer.
                </p>
              </div>
            </>
          )}
        </article>
      </section>
    </div>
  );
};
