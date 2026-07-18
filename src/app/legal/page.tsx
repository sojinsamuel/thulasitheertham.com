import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Home } from "lucide-react";
import { PRIVACY_POLICY_PARAGRAPHS, TERMS_PARAGRAPHS, FOOTER_ABOUT, CONTACT } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms of Use",
  description:
    "Privacy policy and terms of use for the Thulasi Theertham Ayurveda Hospital & Yoga Center website. How we handle your personal and medical information.",
  alternates: { canonical: "/legal" },
  openGraph: {
    title: "Privacy Policy & Terms of Use | Thulasi Theertham Ayurveda",
    description:
      "Privacy policy and terms of use for the Thulasi Theertham Ayurveda Hospital & Yoga Center website.",
    type: "article",
  },
};

export default function LegalPage() {
  return (
    <main className="min-h-screen bg-paper">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="bg-[#2f5d3a]/5 border-b border-[#2f5d3a]/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3 flex items-center gap-2 text-sm text-[#6b5a3e]">
          <Link href="/" className="flex items-center gap-1.5 hover:text-[#2f5d3a]">
            <Home className="h-3.5 w-3.5" /> Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="text-[#2f5d3a] font-medium">Legal</span>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <header className="mb-10 sm:mb-14 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#2f5d3a]/30 text-[#2f5d3a] text-xs font-medium mb-4">
            <ShieldCheck className="h-3 w-3" /> Legal
          </div>
          <h1 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
            Privacy Policy &amp; Terms of Use
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#3a2e1f]/70 max-w-2xl mx-auto">
            Your privacy and trust matter to us. Please read the policy and terms below carefully.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          <section id="privacy-policy" aria-labelledby="privacy-heading" className="scroll-mt-24">
            <div className="rounded-2xl border border-[#2f5d3a]/15 bg-white p-6 sm:p-8">
              <h2 id="privacy-heading" className="font-[family-name:var(--font-serif-display)] text-2xl font-semibold text-[#2f5d3a] mb-4">
                Privacy Policy
              </h2>
              <div className="space-y-4">
                {PRIVACY_POLICY_PARAGRAPHS.map((p, i) => (
                  <p key={i} className="text-sm sm:text-base text-[#3a2e1f]/75 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>

          <section id="terms" aria-labelledby="terms-heading" className="scroll-mt-24">
            <div className="rounded-2xl border border-[#2f5d3a]/15 bg-white p-6 sm:p-8">
              <h2 id="terms-heading" className="font-[family-name:var(--font-serif-display)] text-2xl font-semibold text-[#2f5d3a] mb-4">
                Terms &amp; Conditions
              </h2>
              <div className="space-y-4">
                {TERMS_PARAGRAPHS.map((p, i) => (
                  <p key={i} className="text-sm sm:text-base text-[#3a2e1f]/75 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="mt-12 sm:mt-16 rounded-2xl bg-[#2f5d3a] text-white p-6 sm:p-8">
          <p className="text-sm sm:text-base leading-relaxed text-white/85">{FOOTER_ABOUT}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-[#d4a93a]">
              Email: {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phone1}`} className="inline-flex items-center gap-2 hover:text-[#d4a93a]">
              Phone: {CONTACT.phone1}
            </a>
          </div>
        </section>

        <div className="mt-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2f5d3a] hover:bg-[#244a2e] text-white font-medium transition-colors"
          >
            <Home className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
