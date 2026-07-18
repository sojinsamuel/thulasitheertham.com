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
    <>
      <div className="hidden md:block bg-[#2f5d3a] text-white">
        <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5 hover:text-[#d4a93a] transition-colors">
              <Mail className="h-3.5 w-3.5" /> {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phone1}`} className="flex items-center gap-1.5 hover:text-[#d4a93a] transition-colors">
              <Phone className="h-3.5 w-3.5" /> {CONTACT.phone1}, {CONTACT.phone2}
            </a>
            <span className="flex items-center gap-1.5">
              Mon to Sat: 09:30 AM to 05:30 PM. Sun: 09:30 AM to 01:00 PM
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="opacity-80">Follow us</span>
            <a href="#" aria-label="Facebook" className="hover:text-[#d4a93a] transition-colors">FB</a>
            <a href="#" aria-label="Instagram" className="hover:text-[#d4a93a] transition-colors">IG</a>
            <a href="#" aria-label="YouTube" className="hover:text-[#d4a93a] transition-colors">YT</a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled ? "bg-[#fbf8ef]/95 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(47,93,58,0.18)] border-b border-[#2f5d3a]/15" : "bg-[#fbf8ef]/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <a href="#home" className="flex items-center gap-2 sm:gap-3 group" aria-label="Thulasi Theertham Ayurveda Hospital, Home">
              <div className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#2f5d3a] flex items-center justify-center shadow-md shrink-0">
                <img src="/images/uploads/logo/ttlogo.png" alt="Thulasi Theertham Ayurveda Hospital logo" className="h-7 w-7 sm:h-9 sm:w-9 object-contain invert brightness-0" />
              </div>
              <div className="leading-tight">
                <div className="font-[family-name:var(--font-serif-display)] text-base sm:text-xl font-semibold text-[#2f5d3a]">Thulasi Theertham</div>
                <div className="text-[8px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#6b5a3e]">Ayurveda Hospital &amp; Yoga Center</div>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-3 py-2 rounded-full text-sm font-medium text-[#3a2e1f]/80 hover:text-[#2f5d3a] hover:bg-[#2f5d3a]/5 transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button asChild className="hidden sm:inline-flex bg-[#a4471f] hover:bg-[#8a3a18] text-white shadow-md">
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
    </>
  );
}
