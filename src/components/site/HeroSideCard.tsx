"use client";

import { useState } from "react";
import { Phone, CheckCircle2, ArrowRight, ShieldCheck, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HERO_SIDE_CARD, CONTACT } from "@/lib/site-content";

export function HeroSideCard() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <div className="relative">
      {/* Main card */}
      <div className="relative bg-white rounded-2xl shadow-2xl border border-[#2f5d3a]/10 overflow-hidden">
        {/* Top accent strip */}
        <div className="bg-[#2f5d3a] text-white px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4a93a] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4a93a]"></span>
            </span>
            <span className="text-xs font-medium uppercase tracking-wider">Open now</span>
          </div>
          <span className="text-xs text-white/80">Mon to Sat 9:30 AM to 5:30 PM</span>
        </div>

        <div className="p-6 sm:p-7">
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
                placeholder="+91 phone number"
                className="h-11"
                autoComplete="tel"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full h-11 bg-[#a4471f] hover:bg-[#8a3a18] text-white shadow-md"
            >
              {sent ? (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> We will call you back within the hour
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {HERO_SIDE_CARD.submitLabel} <ArrowRight className="h-4 w-4" />
                </span>
              )}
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
              <div className="h-10 w-10 rounded-full bg-[#2f5d3a] flex items-center justify-center">
                <Phone className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-xs text-[#6b5a3e]">{HERO_SIDE_CARD.phoneLabel}</div>
                <div className="text-sm font-semibold text-[#2f5d3a]">{CONTACT.phone1Display}</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#2f5d3a] opacity-50 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Bottom trust badge */}
        <div className="bg-[#f3edda]/60 border-t border-[#2f5d3a]/10 px-6 py-3 flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="h-4 w-4 text-[#2f5d3a] shrink-0" />
          <span className="text-xs text-[#3a2e1f]/70">{HERO_SIDE_CARD.trustBadge}</span>
        </div>
      </div>

      {/* Floating accent badges */}
      <div className="hidden lg:flex absolute -left-4 top-1/3 bg-white rounded-xl shadow-xl border border-[#2f5d3a]/10 px-3 py-2 items-center gap-2">
        <Award className="h-4 w-4 text-[#d4a93a]" />
        <span className="text-xs font-medium text-[#1f1810] whitespace-nowrap">40+ years</span>
      </div>
      <div className="hidden lg:flex absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-xl border border-[#2f5d3a]/10 px-3 py-2 items-center gap-2">
        <Clock className="h-4 w-4 text-[#2f5d3a]" />
        <span className="text-xs font-medium text-[#1f1810] whitespace-nowrap">Same-day appointments</span>
      </div>
    </div>
  );
}
