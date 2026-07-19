"use client";

import { useState } from "react";
import { Phone, CheckCircle2, ArrowRight, ShieldCheck, Calendar, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { HERO_SIDE_CARD, CONTACT } from "@/lib/site-content";

export function HeroSideCard() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [userName, setUserName] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    setUserName(name);
    setShowConfirm(true);
  }

  return (
    <>
      <div className="relative bg-white rounded-2xl shadow-2xl border border-[#2f5d3a]/10 overflow-hidden">
        {/* Top accent strip - static "Open now" with full hours */}
        <div className="bg-[#2f5d3a] text-white px-5 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4a93a] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4a93a]"></span>
            </span>
            <span className="text-xs font-medium uppercase tracking-wider">Open now</span>
          </div>
          <span className="text-[11px] sm:text-xs text-white/85 tabular-nums lining-nums text-right leading-tight">
            Mon to Sat 9:30 AM to 5:30 PM
            <span className="block sm:inline sm:ml-2 text-white/70">Sun 9:30 AM to 1:00 PM</span>
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <h3 className="font-[family-name:var(--font-serif-display)] text-2xl font-semibold text-[#1f1810] leading-tight">
            {HERO_SIDE_CARD.title}
          </h3>
          <p className="mt-2 text-sm text-[#3a2e1f]/70 leading-relaxed">
            {HERO_SIDE_CARD.subtitle}
          </p>

          {/* Trust bullets */}
          <ul className="mt-5 space-y-2.5">
            {HERO_SIDE_CARD.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-[#3a2e1f]/80">
                <CheckCircle2 className="h-4 w-4 text-[#2f5d3a] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Callback form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <div className="text-xs font-medium uppercase tracking-wider text-[#6b5a3e]">
              {HERO_SIDE_CARD.formLabel}
            </div>
            <div>
              <Label htmlFor="hero-name" className="sr-only">Your name</Label>
              <Input
                id="hero-name"
                name="name"
                required
                placeholder="Your name"
                className="h-11"
                autoComplete="name"
              />
            </div>
            <div>
              <Label htmlFor="hero-phone" className="sr-only">Phone number</Label>
              <Input
                id="hero-phone"
                name="phone"
                type="tel"
                required
                placeholder="Your phone number"
                className="h-11"
                autoComplete="tel"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full h-11 bg-[#a4471f] hover:bg-[#8a3a18] text-white shadow-md"
            >
              <span className="flex items-center gap-2">
                {HERO_SIDE_CARD.submitLabel} <ArrowRight className="h-4 w-4" />
              </span>
            </Button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#2f5d3a]/15" />
            <span className="text-xs text-[#6b5a3e] uppercase tracking-wider">or</span>
            <div className="h-px flex-1 bg-[#2f5d3a]/15" />
          </div>

          {/* Direct call CTA */}
          <a
            href={`tel:${CONTACT.phone1}`}
            className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#2f5d3a]/5 hover:bg-[#2f5d3a]/10 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#2f5d3a] flex items-center justify-center shrink-0">
                <Phone className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-xs text-[#6b5a3e]">{HERO_SIDE_CARD.phoneLabel}</div>
                <div className="text-sm font-semibold text-[#2f5d3a] tabular-nums lining-nums">{CONTACT.phone1Display}</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#2f5d3a] opacity-50 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Bottom trust badge */}
        <div className="bg-[#f3edda]/60 border-t border-[#2f5d3a]/10 px-5 sm:px-6 py-3 flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="h-4 w-4 text-[#2f5d3a] shrink-0" />
          <span className="text-xs text-[#3a2e1f]/70">{HERO_SIDE_CARD.trustBadge}</span>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-[95vw] sm:max-w-md mx-auto p-0 overflow-hidden gap-0">
          {/* Header with success accent */}
          <div className="bg-gradient-to-br from-[#2f5d3a] to-[#244a2e] text-white p-6 sm:p-7 text-center relative">
            <div className="absolute top-3 right-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="text-white/60 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <div className="mx-auto mb-3 h-14 w-14 rounded-full bg-[#d4a93a] flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-[#1f1810]" strokeWidth={2.5} />
            </div>
            <DialogTitle className="font-[family-name:var(--font-serif-display)] text-2xl sm:text-3xl font-semibold text-white leading-tight">
              {userName ? `Thank you, ${userName.split(" ")[0]}.` : "Thank you."}
            </DialogTitle>
            <DialogDescription className="text-[#d4a93a] text-sm mt-1 font-medium">
              Your callback request has been received.
            </DialogDescription>
          </div>

          {/* Body - marketing psychology driven */}
          <div className="p-5 sm:p-7 space-y-4">
            <p className="text-sm sm:text-base text-[#3a2e1f]/85 leading-relaxed">
              A senior physician from our team will call you back within the hour during OPD hours. Your first conversation will be with a vaidya, not a salesperson.
            </p>

            {/* What happens next - reduces uncertainty */}
            <div className="rounded-xl bg-[#f3edda]/60 border border-[#2f5d3a]/15 p-4 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2f5d3a] flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> What happens next
              </h4>
              <ol className="space-y-2 text-sm text-[#3a2e1f]/80">
                <li className="flex gap-2.5">
                  <span className="flex h-5 w-5 rounded-full bg-[#2f5d3a] text-white text-xs font-semibold items-center justify-center shrink-0 mt-0.5 tabular-nums lining-nums">1</span>
                  <span>We call you within the hour during OPD hours to understand your concern.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="flex h-5 w-5 rounded-full bg-[#2f5d3a] text-white text-xs font-semibold items-center justify-center shrink-0 mt-0.5 tabular-nums lining-nums">2</span>
                  <span>The vaidya suggests the right treatment path and a suitable consultation slot.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="flex h-5 w-5 rounded-full bg-[#2f5d3a] text-white text-xs font-semibold items-center justify-center shrink-0 mt-0.5 tabular-nums lining-nums">3</span>
                  <span>You visit us at Pandalam, or we help you plan travel if you are from out of town.</span>
                </li>
              </ol>
            </div>

            {/* Social proof - builds trust */}
            <div className="flex items-start gap-2.5 text-xs text-[#3a2e1f]/70 italic">
              <ShieldCheck className="h-4 w-4 text-[#2f5d3a] shrink-0 mt-0.5" />
              <span>Authorised Vaidyaratnam dealership. Separate male and female treatment rooms. Genuine classical Ayurveda since the day we opened.</span>
            </div>

            {/* OPD hours reminder - reduces "when will they call?" anxiety */}
            <div className="flex items-center gap-2 text-xs text-[#6b5a3e] bg-[#fbf8ef] rounded-lg px-3 py-2">
              <Clock className="h-3.5 w-3.5 text-[#2f5d3a] shrink-0" />
              <span className="tabular-nums lining-nums">OPD hours: Mon to Sat 9:30 AM to 5:30 PM, Sun 9:30 AM to 1:00 PM</span>
            </div>
          </div>

          {/* Footer CTAs */}
          <DialogFooter className="p-4 sm:p-5 bg-[#fbf8ef] border-t border-[#2f5d3a]/10 flex-col sm:flex-row gap-2">
            <a
              href={`tel:${CONTACT.phone1}`}
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-[#2f5d3a] hover:bg-[#244a2e] text-white text-sm font-medium transition-colors"
            >
              <Phone className="h-4 w-4" /> Call now instead
            </a>
            <a
              href="#"
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-[#25d366] hover:bg-[#1da851] text-white text-sm font-medium transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
