"use client";

import { useState } from "react";
import { Menu, ChevronRight, Phone, Mail, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { NAV_LINKS, CONTACT } from "@/lib/site-content";

export function Header({ scrolled }: { scrolled: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#fbf8ef]/95 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(47,93,58,0.18)] border-b border-[#2f5d3a]/15"
          : "bg-[#fbf8ef]/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 sm:gap-3 group shrink-0"
            aria-label="Thulasi Theertham Ayurveda Hospital, Home"
          >
            <div className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#2f5d3a] flex items-center justify-center shadow-md shrink-0">
              <img
                src="/images/uploads/logo/ttlogo.png"
                alt="Thulasi Theertham Ayurveda Hospital logo"
                className="h-7 w-7 sm:h-9 sm:w-9 object-contain invert brightness-0"
              />
            </div>
            <div className="leading-tight">
              <div className="font-[family-name:var(--font-serif-display)] text-base sm:text-xl font-semibold text-[#2f5d3a] whitespace-nowrap">
                Thulasi Theertham
              </div>
              <div className="text-[8px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#6b5a3e] whitespace-nowrap">
                Ayurveda Hospital &amp; Yoga Center
              </div>
            </div>
          </a>

          {/* Desktop nav - whitespace-nowrap prevents labels like "Our Doctors" from breaking */}
          <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 rounded-full text-sm font-medium text-[#3a2e1f]/80 hover:text-[#2f5d3a] hover:bg-[#2f5d3a]/5 transition-colors whitespace-nowrap"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right side: phone (xl only) + Book Appointment button + mobile menu */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`tel:${CONTACT.phone1}`}
              className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-[#2f5d3a] hover:bg-[#2f5d3a]/5 transition-colors whitespace-nowrap"
              aria-label={`Call us at ${CONTACT.phone1Display}`}
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums lining-nums">{CONTACT.phone1Display}</span>
            </a>

            <Button
              asChild
              className="hidden sm:inline-flex bg-[#a4471f] hover:bg-[#8a3a18] text-white shadow-md whitespace-nowrap"
            >
              <a href="#contact">
                <Calendar className="h-4 w-4 mr-2" /> Book Appointment
              </a>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[360px] overflow-y-auto">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-left">
                    <img src="/images/uploads/logo/ttlogo.png" alt="" className="h-7 w-7" />
                    <span className="font-[family-name:var(--font-serif-display)] text-[#2f5d3a]">Thulasi Theertham</span>
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
                  {NAV_LINKS.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-[#3a2e1f]/80 hover:bg-[#2f5d3a]/5 hover:text-[#2f5d3a] transition-colors"
                    >
                      {l.label}
                      <ChevronRight className="h-4 w-4 opacity-50" />
                    </a>
                  ))}
                </nav>
                <div className="mt-4 p-4 rounded-xl bg-[#2f5d3a]/5 border border-[#2f5d3a]/10">
                  <p className="text-sm font-medium text-[#2f5d3a] mb-2">Talk to us</p>
                  <a href={`tel:${CONTACT.phone1}`} className="flex items-center gap-2 text-sm text-[#3a2e1f]/80 hover:text-[#2f5d3a] py-1">
                    <Phone className="h-4 w-4" /> {CONTACT.phone1}
                  </a>
                  <a href={`tel:${CONTACT.phone2}`} className="flex items-center gap-2 text-sm text-[#3a2e1f]/80 hover:text-[#2f5d3a] py-1">
                    <Phone className="h-4 w-4" /> {CONTACT.phone2}
                  </a>
                  <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-sm text-[#3a2e1f]/80 hover:text-[#2f5d3a] py-1 break-all">
                    <Mail className="h-4 w-4" /> {CONTACT.email}
                  </a>
                  <p className="text-xs text-[#6b5a3e] mt-2 pt-2 border-t border-[#2f5d3a]/10">
                    Mon to Sat 9:30 AM to 5:30 PM, Sun 9:30 AM to 1:00 PM
                  </p>
                </div>
                <Button asChild className="mt-4 w-full bg-[#2f5d3a] hover:bg-[#244a2e] text-white">
                  <a href="#contact" onClick={() => setMobileOpen(false)}>
                    <Calendar className="h-4 w-4 mr-2" /> Book Appointment
                  </a>
                </Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
