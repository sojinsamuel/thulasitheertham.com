"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Leaf,
  Phone,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
  ChevronRight,
  Star,
  Quote,
  Calendar,
  ArrowRight,
  Heart,
  Sparkles,
  Activity,
  Users,
  Award,
  ShieldCheck,
  Stethoscope,
  Droplets,
  Flower2,
  Baby,
  Apple,
  Brain,
  Wind,
  Send,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  CONTACT,
  NAV_LINKS,
  TREATMENT_MENU,
  HERO_SLIDES,
  STATS,
  STEPS,
  ABOUT_PARAGRAPHS,
  WHY_CHOOSE,
  TREATMENTS,
  DOCTORS,
  TESTIMONIALS,
  GALLERY,
  NEWS,
  QUOTES,
  PRIVACY_POLICY_PARAGRAPHS,
  TERMS_PARAGRAPHS,
  FOOTER_ABOUT,
} from "@/lib/site-content";

const WHY_ICONS = [Sparkles, Heart, Stethoscope, ShieldCheck, Activity, Award];
const TREATMENT_ICONS = [Activity, Apple, Baby, Brain, Wind, Flower2, Droplets, Flower2, Stethoscope];

// Reusable animation variants
const useVariants = () => {
  const prefersReduced = useReducedMotion();
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
  const item = prefersReduced
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
      };
  return { container, item };
};

// ============================================================
// HEADER
// ============================================================
function Header({ scrolled }: { scrolled: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top contact bar */}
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
              <Clock className="h-3.5 w-3.5" /> Mon to Sat: 09:30 AM to 05:30 PM. Sun: 09:30 AM to 01:00 PM
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="opacity-80">Follow us</span>
            <a href="#" aria-label="Facebook" className="hover:text-[#d4a93a] transition-colors"><Facebook className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="Instagram" className="hover:text-[#d4a93a] transition-colors"><Instagram className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="YouTube" className="hover:text-[#d4a93a] transition-colors"><Youtube className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#fbf8ef]/95 backdrop-blur-md shadow-[0_10px_40px_-10px_rgba(47,93,58,0.18)] border-b border-[#2f5d3a]/15" : "bg-[#fbf8ef]/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <a href="#home" className="flex items-center gap-2 sm:gap-3 group" aria-label="Thulasi Theertham Ayurveda Hospital, Home">
              <div className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#2f5d3a] flex items-center justify-center shadow-md transition-transform group-hover:scale-105 shrink-0">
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
                  className="px-3 py-2 rounded-full text-sm font-medium text-[#3a2e1f]/80 hover:text-[#2f5d3a] hover:bg-[#2f5d3a]/5 transition-all"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button asChild className="hidden sm:inline-flex bg-[#a4471f] hover:bg-[#8a3a18] text-white shadow-md hover:shadow-lg">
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

// ============================================================
// HERO
// ============================================================
function Hero() {
  const { container, item } = useVariants();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveSlide((p) => (p + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden" aria-label="Welcome to Thulasi Theertham Ayurveda Hospital">
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/uploads/about/banner.jpg"
          alt="Ayurvedic herbs, mortar and pestle, flowers and natural remedies arranged on a wooden surface"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#fbf8ef]/95 via-[#fbf8ef]/85 to-[#fbf8ef]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fbf8ef] via-transparent to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 md:py-28 lg:py-36">
        <motion.div initial="hidden" animate="show" variants={container} className="max-w-3xl">
          <motion.div variants={item}>
            <Badge variant="outline" className="mb-4 sm:mb-5 bg-[#fbf8ef]/70 backdrop-blur border-[#2f5d3a]/30 text-[#2f5d3a]">
              <Leaf className="h-3 w-3 mr-1.5" /> Authentic Kerala Ayurveda in Pandalam
            </Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-[family-name:var(--font-serif-display)] text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.05] text-[#1f1810] text-balance"
          >
            Thulasi Theertham <span className="text-[#2f5d3a]">Ayurveda</span> Hospital &amp; Yoga Center
          </motion.h1>

          <motion.div variants={item} className="mt-4 sm:mt-6">
            <p key={activeSlide} className="text-base sm:text-lg md:text-xl text-[#3a2e1f]/80 text-pretty max-w-2xl">
              <span className="block text-[#a4471f] font-medium mb-1">{HERO_SLIDES[activeSlide].eyebrow}</span>
              {HERO_SLIDES[activeSlide].subtitle}
            </p>
          </motion.div>

          <motion.div variants={item} className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <Button asChild size="lg" className="bg-[#2f5d3a] hover:bg-[#244a2e] text-white shadow-lg hover:shadow-xl text-base h-11 sm:h-12 px-6 sm:px-7">
              <a href="#contact">
                Book a Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base h-11 sm:h-12 px-6 sm:px-7 bg-[#fbf8ef]/70 backdrop-blur border-[#2f5d3a]/30 text-[#2f5d3a] hover:bg-[#2f5d3a]/5">
              <a href="#treatments">Explore Treatments</a>
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-xl sm:rounded-2xl bg-[#fbf8ef]/70 backdrop-blur border border-[#2f5d3a]/10 px-3 py-2 sm:px-4 sm:py-3">
                <div className="font-[family-name:var(--font-serif-display)] text-2xl sm:text-3xl font-semibold text-[#2f5d3a]">{s.value}</div>
                <div className="text-[10px] sm:text-xs text-[#6b5a3e] mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="border-y border-[#2f5d3a]/15 bg-[#2f5d3a]/5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee py-3" aria-hidden="true">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-6 sm:gap-8 px-4 text-xs sm:text-sm text-[#3a2e1f]/60">
              {TREATMENT_MENU.map((t) => (
                <span key={t} className="flex items-center gap-2 sm:gap-3">
                  <Leaf className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#2f5d3a]/70" />
                  <span className="uppercase tracking-wider">{t}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// STEPS (Best Checkup / Book Appointment / At Your Service)
// ============================================================
function Steps() {
  const { container, item } = useVariants();
  return (
    <section className="py-12 sm:py-16 bg-[#fbf8ef]" aria-label="How to get started at Thulasi Theertham">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="grid md:grid-cols-3 gap-5 sm:gap-6"
        >
          {STEPS.map((s) => (
            <motion.div key={s.step} variants={item}>
              <Card className="h-full border-[#2f5d3a]/15 hover:shadow-lg hover:border-[#2f5d3a]/30 transition-all">
                <CardContent className="p-5 sm:p-7">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl font-light text-[#a4471f]">{s.step}</span>
                    <h3 className="font-[family-name:var(--font-serif-display)] text-lg sm:text-xl font-semibold text-[#2f5d3a]">{s.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#3a2e1f]/70 leading-relaxed">{s.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// ABOUT
// ============================================================
function About() {
  const { container, item } = useVariants();
  const hours = [
    { label: ABOUT_PARAGRAPHS.length > 0 ? "Monday to Friday" : "", time: "09:30 am to 05:30 pm" },
    { label: "Saturday", time: "09:30 am to 05:30 pm" },
    { label: "Sunday", time: "09:30 am to 01:00 pm" },
  ];
  // Use the canonical working hours labels from CONTACT instead
  const workHours = [
    { label: CONTACT.hoursWeekdayLabel, time: CONTACT.hoursWeekday },
    { label: CONTACT.hoursSaturdayLabel, time: CONTACT.hoursSaturday },
    { label: CONTACT.hoursSundayLabel, time: CONTACT.hoursSunday },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32" aria-label="About Thulasi Theertham Ayurveda Hospital">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:sticky lg:top-24"
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/images/uploads/about/abtimg.png"
                alt="Ayurvedic herbs, mortar and pestle with traditional remedies at Thulasi Theertham"
                className="w-full h-[400px] sm:h-[520px] object-cover"
                loading="lazy"
              />
            </div>

            <div className="absolute -bottom-6 -right-2 sm:-right-6 w-44 sm:w-60 bg-[#fbf8ef] rounded-xl sm:rounded-2xl shadow-xl border border-[#2f5d3a]/10 p-4 sm:p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-full bg-[#a4471f] flex items-center justify-center">
                  <Award className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-[family-name:var(--font-serif-display)] text-2xl font-semibold text-[#2f5d3a]">40+</div>
                  <div className="text-xs text-[#6b5a3e]">Years of Service</div>
                </div>
              </div>
              <p className="text-xs text-[#3a2e1f]/70 mt-1">Healing at the educational and cultural capital of Central Travancore.</p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={container}
          >
            <motion.div variants={item}>
              <Badge variant="outline" className="mb-3 sm:mb-4 border-[#2f5d3a]/30 text-[#2f5d3a]">
                <Sparkles className="h-3 w-3 mr-1.5" /> Welcome to
              </Badge>
            </motion.div>
            <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
              Thulasi Theertham Ayurveda Hospital &amp; Yoga Center
            </motion.h2>

            {ABOUT_PARAGRAPHS.map((p, i) => (
              <motion.p key={i} variants={item} className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/75 leading-relaxed">
                {p}
              </motion.p>
            ))}

            {/* Working hours */}
            <motion.div variants={item} className="mt-6 sm:mt-8 grid sm:grid-cols-2 gap-4">
              <Card className="border-[#2f5d3a]/15">
                <CardContent className="p-5">
                  <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold text-[#2f5d3a] mb-3 flex items-center gap-2">
                    <Clock className="h-4 w-4" /> Working Hours
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {workHours.map((h) => (
                      <li key={h.label} className="flex justify-between gap-3 text-[#3a2e1f]/75">
                        <span>{h.label}</span>
                        <span className="text-[#3a2e1f]/90 font-medium text-right">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-[#a4471f] text-white border-transparent">
                <CardContent className="p-5">
                  <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold mb-2 flex items-center gap-2">
                    <Phone className="h-4 w-4" /> Emergency Case
                  </h3>
                  <p className="text-sm text-white/85 mb-3">In an emergency condition, time is precious. Please feel free to contact us at</p>
                  <a href={`tel:${CONTACT.emergency}`} className="font-[family-name:var(--font-serif-display)] text-xl sm:text-2xl font-semibold hover:text-[#f4d27a] transition-colors">
                    {CONTACT.phone2Display}
                  </a>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item} className="mt-6 sm:mt-8">
              <Button asChild className="bg-[#2f5d3a] hover:bg-[#244a2e] text-white shadow-md">
                <a href="#treatments">Discover Our Treatments <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// WHY CHOOSE US
// ============================================================
function WhyChoose() {
  const { container, item } = useVariants();
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#2f5d3a] text-white relative overflow-hidden" aria-label="Why choose Thulasi Theertham">
      <div className="absolute inset-0 bg-leaf-pattern opacity-30" />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#d4a93a]/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#a4471f]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="max-w-3xl mb-10 sm:mb-14">
          <motion.div variants={item}>
            <Badge variant="outline" className="mb-3 sm:mb-4 border-[#d4a93a]/50 text-[#d4a93a] bg-[#d4a93a]/10">
              <Heart className="h-3 w-3 mr-1.5" /> Why Thulasitheertham
            </Badge>
          </motion.div>
          <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-balance">
            Six reasons patients trust us with their healing
          </motion.h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {WHY_CHOOSE.map((w, i) => {
            const Icon = WHY_ICONS[i] || Sparkles;
            return (
              <motion.div key={w.title} variants={item}>
                <Card className="h-full bg-white/5 backdrop-blur border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1">
                  <CardContent className="p-5 sm:p-7">
                    <div className="flex items-center gap-3 mb-3 sm:mb-4">
                      <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-[#d4a93a] text-[#1f1810] flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-[family-name:var(--font-serif-display)] text-2xl sm:text-3xl font-light text-white/30">0{i + 1}</span>
                    </div>
                    <h3 className="font-[family-name:var(--font-serif-display)] text-lg sm:text-xl font-semibold mb-2">{w.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed">{w.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// TREATMENTS
// ============================================================
function Treatments() {
  const { container, item } = useVariants();
  return (
    <section id="treatments" className="py-16 sm:py-24 lg:py-32" aria-label="Ayurvedic treatments offered at Thulasi Theertham">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="max-w-3xl mb-10 sm:mb-14">
          <motion.div variants={item}>
            <Badge variant="outline" className="mb-3 sm:mb-4 border-[#a4471f]/40 text-[#a4471f]">
              <Activity className="h-3 w-3 mr-1.5" /> Our Treatments
            </Badge>
          </motion.div>
          <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
            We make it simple to take with your best Thulasitheertham
          </motion.h2>
          <motion.p variants={item} className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70">
            Every protocol begins with a detailed case taking and the classical ashtasthana pariksha, the eight-fold examination. Your treatment plan is then designed around your prakriti (constitution) and vikriti (current imbalance), reviewed daily and adjusted as you respond.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {TREATMENTS.map((t, i) => {
            const Icon = TREATMENT_ICONS[i] || Activity;
            return (
              <motion.article key={t.title} variants={item} className="group">
                <Card className="h-full overflow-hidden border-[#2f5d3a]/15 hover:border-[#2f5d3a]/40 hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#2f5d3a]/5">
                    <img
                      src={t.image}
                      alt={t.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <Badge className="absolute top-3 left-3 bg-[#fbf8ef]/95 text-[#2f5d3a] border border-[#2f5d3a]/20 backdrop-blur">
                      {t.tag}
                    </Badge>
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                      <div className="flex items-center gap-2 text-white">
                        <div className="h-8 w-8 rounded-lg bg-[#2f5d3a]/80 backdrop-blur flex items-center justify-center">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold text-[#1f1810]">{t.title}</h3>
                    <p className="text-xs text-[#a4471f] font-medium mt-1">{t.short}</p>
                    <p className="text-sm text-[#3a2e1f]/70 mt-3 leading-relaxed">{t.desc}</p>
                  </CardContent>
                </Card>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-10 sm:mt-12 text-center">
          <Button asChild size="lg" className="bg-[#2f5d3a] hover:bg-[#244a2e] text-white shadow-md">
            <a href="#contact">
              <Calendar className="h-4 w-4 mr-2" /> Book Your Treatment Plan
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// DOCTORS
// ============================================================
function Doctors() {
  const { container, item } = useVariants();
  return (
    <section id="doctors" className="py-16 sm:py-24 lg:py-32 bg-[#f3edda]/50" aria-label="Our doctors at Thulasi Theertham">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="max-w-3xl mb-10 sm:mb-14">
          <motion.div variants={item}>
            <Badge variant="outline" className="mb-3 sm:mb-4 border-[#2f5d3a]/30 text-[#2f5d3a]">
              <Users className="h-3 w-3 mr-1.5" /> Our Doctors
            </Badge>
          </motion.div>
          <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
            Healing at Thulasitheertham is a multidimensional approach
          </motion.h2>
          <motion.p variants={item} className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70">
            Our trained professionals draw from a range of alternative healing practices with deep experience in classical Ayurveda. Every patient is reviewed by the team, not just by a single physician.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {DOCTORS.map((d) => (
            <motion.div key={d.name} variants={item}>
              <Card className="group h-full overflow-hidden border-[#2f5d3a]/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-[#2f5d3a]/10 to-[#d4a93a]/10 flex items-center justify-center">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="h-24 w-24 rounded-full bg-[#2f5d3a] flex items-center justify-center mb-4">
                      <span className="font-[family-name:var(--font-serif-display)] text-3xl font-semibold text-white">
                        {d.name.replace("Dr. ", "").charAt(0)}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-serif-display)] text-xl font-semibold text-[#1f1810]">{d.name}</h3>
                    <p className="text-sm text-[#a4471f] font-medium mt-1">{d.role}</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2f5d3a]/90 via-[#2f5d3a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <p className="text-white text-sm leading-relaxed">{d.bio}</p>
                  </div>
                </div>
                <CardContent className="p-4 sm:p-5">
                  <h3 className="font-[family-name:var(--font-serif-display)] text-base sm:text-lg font-semibold text-[#1f1810]">{d.name}</h3>
                  <p className="text-xs sm:text-sm text-[#a4471f] font-medium mt-0.5">{d.role}</p>
                  <p className="text-xs text-[#3a2e1f]/65 mt-2 leading-relaxed line-clamp-3">{d.bio}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// GALLERY
// ============================================================
function Gallery() {
  const { container, item } = useVariants();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-16 sm:py-24 lg:py-32" aria-label="Gallery of Thulasi Theertham Ayurveda Hospital">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="max-w-3xl mb-10 sm:mb-14">
          <motion.div variants={item}>
            <Badge variant="outline" className="mb-3 sm:mb-4 border-[#a4471f]/40 text-[#a4471f]">
              <Sparkles className="h-3 w-3 mr-1.5" /> Creative
            </Badge>
          </motion.div>
          <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
            Our Gallery
          </motion.h2>
          <motion.p variants={item} className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70">
            A glimpse into our treatment rooms, the inauguration of the hospital and the medical camps we have held in the community.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY.map((g, i) => (
            <motion.button
              key={g.src + i}
              variants={item}
              type="button"
              onClick={() => setLightbox(i)}
              className={`group relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer ${i % 7 === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square sm:aspect-auto" : "aspect-square"}`}
              aria-label={`Open image: ${g.label}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3 text-white text-xs sm:text-sm font-medium translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 text-left">
                {g.label}
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full"
            onClick={() => setLightbox(null)}
            aria-label="Close image viewer"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-3 hover:bg-white/10 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p === null ? 0 : (p - 1 + GALLERY.length) % GALLERY.length));
            }}
            aria-label="Previous image"
          >
            <ChevronRight className="h-6 w-6 rotate-180" />
          </button>
          <figure className="max-w-5xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY[lightbox].src}
              alt={GALLERY[lightbox].alt}
              className="max-w-full max-h-[75vh] object-contain rounded-lg"
            />
            <figcaption className="text-white text-sm mt-4 text-center">
              {GALLERY[lightbox].label} ({lightbox + 1} of {GALLERY.length})
            </figcaption>
          </figure>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-3 hover:bg-white/10 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p === null ? 0 : (p + 1) % GALLERY.length));
            }}
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}

// ============================================================
// TESTIMONIALS
// ============================================================
function Testimonials() {
  const { container, item } = useVariants();
  return (
    <section id="testimonials" className="py-16 sm:py-24 lg:py-32 bg-[#2f5d3a] text-white relative overflow-hidden" aria-label="Patient testimonials">
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#d4a93a]/15 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#a4471f]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="max-w-3xl mb-10 sm:mb-14">
          <motion.div variants={item}>
            <Badge variant="outline" className="mb-3 sm:mb-4 border-[#d4a93a]/50 text-[#d4a93a] bg-[#d4a93a]/10">
              <Quote className="h-3 w-3 mr-1.5" /> Patient Stories
            </Badge>
          </motion.div>
          <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-balance">
            Healing that travels across the world
          </motion.h2>
          <motion.div variants={item} className="mt-5 sm:mt-6 flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#d4a93a] text-[#d4a93a]" />
              ))}
            </div>
            <span className="text-white/80 text-sm">Five star rating from patients across India and abroad</span>
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.name} variants={item}>
              <Card className="h-full bg-white/5 backdrop-blur border-white/15">
                <CardContent className="p-6 sm:p-7 flex flex-col h-full">
                  <Quote className="h-8 w-8 sm:h-9 sm:w-9 text-[#d4a93a] mb-3 sm:mb-4" />
                  <p className="text-white/90 leading-relaxed flex-1 text-sm sm:text-base">{t.quote}</p>
                  <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/15">
                    <div className="font-[family-name:var(--font-serif-display)] text-lg font-semibold">{t.name}</div>
                    <div className="text-sm text-white/70">{t.location}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Charaka and Vasant Lad quotes */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="mt-10 sm:mt-14 grid md:grid-cols-2 gap-5 sm:gap-6">
          {QUOTES.map((q) => (
            <motion.blockquote key={q.author} variants={item} className="border-l-2 border-[#d4a93a] pl-5 sm:pl-6 py-2">
              <p className="font-[family-name:var(--font-serif-display)] text-lg sm:text-xl italic text-white/95 leading-relaxed">{q.text}</p>
              <footer className="mt-2 sm:mt-3 text-sm text-[#d4a93a] font-medium">- {q.author}</footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// NEWS
// ============================================================
function News() {
  const { container, item } = useVariants();
  return (
    <section id="news" className="py-16 sm:py-24 lg:py-32" aria-label="News and events at Thulasi Theertham">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="max-w-3xl mb-10 sm:mb-14">
          <motion.div variants={item}>
            <Badge variant="outline" className="mb-3 sm:mb-4 border-[#a4471f]/40 text-[#a4471f]">
              <Calendar className="h-3 w-3 mr-1.5" /> News &amp; Events
            </Badge>
          </motion.div>
          <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
            Our news and events
          </motion.h2>
          <motion.p variants={item} className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70">
            Free medical camps, the inauguration of our diabetes clinic, and articles on the relevance of Ayurveda in modern life.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {NEWS.map((n) => (
            <motion.article key={n.title} variants={item}>
              <Card className="group h-full overflow-hidden border-[#2f5d3a]/15 hover:border-[#2f5d3a]/40 hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={n.image}
                    alt={n.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <Badge className="absolute top-3 left-3 bg-[#fbf8ef]/95 text-[#2f5d3a] border border-[#2f5d3a]/20 backdrop-blur">
                    {n.tag}
                  </Badge>
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#6b5a3e] mb-2">
                    <Calendar className="h-3.5 w-3.5" /> {n.date}
                  </div>
                  <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold text-[#1f1810] leading-snug">{n.title}</h3>
                  <p className="mt-2 sm:mt-3 text-sm text-[#3a2e1f]/70 leading-relaxed line-clamp-4">{n.excerpt}</p>
                  <a href="#news" className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#2f5d3a] hover:gap-2.5 transition-all">
                    Read more <ArrowRight className="h-4 w-4" />
                  </a>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// CONTACT + APPOINTMENT FORM
// ============================================================
function Contact() {
  const { container, item } = useVariants();
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-[#f3edda]/50" aria-label="Contact Thulasi Theertham Ayurveda Hospital">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-14">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="lg:col-span-2">
            <motion.div variants={item}>
              <Badge variant="outline" className="mb-3 sm:mb-4 border-[#2f5d3a]/30 text-[#2f5d3a]">
                <Mail className="h-3 w-3 mr-1.5" /> Get in touch
              </Badge>
            </motion.div>
            <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
              Contact us for help
            </motion.h2>
            <motion.p variants={item} className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70">
              Share a few details and our front desk will reach out within one working day to schedule your consultation. In an emergency, please call our hotline directly.
            </motion.p>

            <motion.div variants={item} className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
              <a href={`tel:${CONTACT.phone1}`} className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl sm:rounded-2xl bg-[#fbf8ef] border border-[#2f5d3a]/10 hover:border-[#2f5d3a]/30 transition-colors">
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-[#2f5d3a] flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#6b5a3e]">Phone</div>
                  <div className="font-medium text-[#1f1810]">{CONTACT.phone1Display}</div>
                  <div className="text-sm text-[#3a2e1f]/70">{CONTACT.phone2Display}</div>
                </div>
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl sm:rounded-2xl bg-[#fbf8ef] border border-[#2f5d3a]/10 hover:border-[#2f5d3a]/30 transition-colors">
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-[#a4471f] flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#6b5a3e]">Email</div>
                  <div className="font-medium text-[#1f1810] break-all">{CONTACT.email}</div>
                  <div className="text-sm text-[#3a2e1f]/70">We reply within one working day</div>
                </div>
              </a>
              <div className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl sm:rounded-2xl bg-[#fbf8ef] border border-[#2f5d3a]/10">
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-[#d4a93a] flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-[#1f1810]" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#6b5a3e]">Address</div>
                  <div className="font-medium text-[#1f1810]">{CONTACT.address}</div>
                  <div className="text-sm text-[#3a2e1f]/70">{CONTACT.hoursWeekdayLabel} {CONTACT.hoursWeekday}, {CONTACT.hoursSundayLabel} {CONTACT.hoursSunday}</div>
                </div>
              </div>
            </motion.div>

            <motion.a
              variants={item}
              href="#"
              className="mt-5 sm:mt-6 inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#25d366] text-white shadow-md hover:shadow-lg transition-shadow"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="font-medium">Chat with us on WhatsApp</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <Card className="shadow-xl border-[#2f5d3a]/15">
              <CardContent className="p-6 sm:p-7 lg:p-10">
                <h3 className="font-[family-name:var(--font-serif-display)] text-xl sm:text-2xl font-semibold text-[#1f1810] mb-1">Book an Appointment Now</h3>
                <p className="text-sm text-[#6b5a3e] mb-6 sm:mb-7">All fields marked with * are required.</p>
                <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Full name *</Label>
                      <Input id="name" name="name" required placeholder="Your name" className="h-11" autoComplete="name" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input id="phone" name="phone" type="tel" required placeholder="+91 ..." className="h-11" autoComplete="tel" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" placeholder="you@example.com" className="h-11" autoComplete="email" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="doctor">Select doctor</Label>
                      <Select name="doctor">
                        <SelectTrigger id="doctor" className="h-11">
                          <SelectValue placeholder="Select a doctor" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="jayasingh">Dr. P. N. Jayasingh</SelectItem>
                          <SelectItem value="venugopal">Dr. P. S. Venugopal</SelectItem>
                          <SelectItem value="soumya">Dr. Soumya R. Rajan</SelectItem>
                          <SelectItem value="veena">Dr. Veena Venugopal S.</SelectItem>
                          <SelectItem value="any">Any available doctor</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="treatment">Treatment of interest</Label>
                    <Select name="treatment">
                      <SelectTrigger id="treatment" className="h-11">
                        <SelectValue placeholder="Select a treatment" />
                      </SelectTrigger>
                      <SelectContent>
                        {TREATMENT_MENU.map((t) => (
                          <SelectItem key={t} value={t.toLowerCase().replace(/[^a-z]+/g, "-")}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">Tell us briefly about your concern</Label>
                    <Textarea id="message" name="message" rows={4} placeholder="Symptoms, duration, prior treatments..." />
                  </div>
                  <Button type="submit" size="lg" className="w-full h-11 sm:h-12 bg-[#2f5d3a] hover:bg-[#244a2e] text-white shadow-md">
                    {sent ? (
                      <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Request received. We will call you shortly.</span>
                    ) : (
                      <span className="flex items-center gap-2"><Send className="h-4 w-4" /> Submit Now</span>
                    )}
                  </Button>
                  <p className="text-xs text-[#6b5a3e] text-center">By submitting, you agree to our <a href="#privacy-policy" className="underline hover:text-[#2f5d3a]">Privacy Policy</a>.</p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// PRIVACY POLICY + TERMS (legal section)
// ============================================================
function Legal() {
  const { container, item } = useVariants();
  return (
    <section id="legal" className="py-16 sm:py-24 lg:py-32 bg-[#fbf8ef]" aria-label="Privacy Policy and Terms and Conditions">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={container} className="text-center mb-10 sm:mb-14">
          <motion.div variants={item}>
            <Badge variant="outline" className="mb-3 sm:mb-4 border-[#2f5d3a]/30 text-[#2f5d3a]">
              <ShieldCheck className="h-3 w-3 mr-1.5" /> Legal
            </Badge>
          </motion.div>
          <motion.h2 variants={item} className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
            Privacy Policy &amp; Terms of Use
          </motion.h2>
          <motion.p variants={item} className="mt-4 sm:mt-5 text-sm sm:text-base text-[#3a2e1f]/70 max-w-2xl mx-auto">
            Your privacy and trust matter to us. Please read the policy and terms below carefully.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          <motion.div id="privacy-policy" variants={item} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <Card className="h-full border-[#2f5d3a]/15">
              <CardContent className="p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-serif-display)] text-2xl font-semibold text-[#2f5d3a] mb-4">Privacy Policy</h3>
                <Accordion type="single" collapsible defaultValue="p1">
                  {PRIVACY_POLICY_PARAGRAPHS.map((p, i) => (
                    <AccordionItem key={i} value={`p${i + 1}`}>
                      <AccordionTrigger className="text-sm sm:text-base font-medium text-left hover:no-underline">
                        Section {i + 1}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm sm:text-base text-[#3a2e1f]/75 leading-relaxed">
                        {p}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div id="terms" variants={item} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <Card className="h-full border-[#2f5d3a]/15">
              <CardContent className="p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-serif-display)] text-2xl font-semibold text-[#2f5d3a] mb-4">Terms &amp; Conditions</h3>
                <Accordion type="single" collapsible defaultValue="t1">
                  {TERMS_PARAGRAPHS.map((p, i) => (
                    <AccordionItem key={i} value={`t${i + 1}`}>
                      <AccordionTrigger className="text-sm sm:text-base font-medium text-left hover:no-underline">
                        Section {i + 1}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm sm:text-base text-[#3a2e1f]/75 leading-relaxed">
                        {p}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer className="bg-[#2f5d3a] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-11 w-11 rounded-full bg-white/10 flex items-center justify-center">
                <img src="/images/uploads/logo/ttlogo.png" alt="" className="h-7 w-7 object-contain invert brightness-0" />
              </div>
              <div className="leading-tight">
                <div className="font-[family-name:var(--font-serif-display)] text-lg sm:text-xl font-semibold">Thulasi Theertham</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/60">Ayurveda Hospital &amp; Yoga Center</div>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">{FOOTER_ABOUT}</p>
            <div className="flex items-center gap-3 mt-5">
              <a href="#" aria-label="Facebook" className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#d4a93a] hover:text-[#1f1810] flex items-center justify-center transition-colors"><Facebook className="h-4 w-4" /></a>
              <a href="#" aria-label="Instagram" className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#d4a93a] hover:text-[#1f1810] flex items-center justify-center transition-colors"><Instagram className="h-4 w-4" /></a>
              <a href="#" aria-label="YouTube" className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#d4a93a] hover:text-[#1f1810] flex items-center justify-center transition-colors"><Youtube className="h-4 w-4" /></a>
            </div>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold mb-4">Our Treatments</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {TREATMENT_MENU.map((t) => (
                <li key={t}>
                  <a href="#treatments" className="hover:text-[#d4a93a] transition-colors">{t}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#about" className="hover:text-[#d4a93a] transition-colors">About us</a></li>
              <li><a href="#doctors" className="hover:text-[#d4a93a] transition-colors">Our Doctors</a></li>
              <li><a href="#gallery" className="hover:text-[#d4a93a] transition-colors">Gallery</a></li>
              <li><a href="#news" className="hover:text-[#d4a93a] transition-colors">News &amp; Events</a></li>
              <li><a href="#contact" className="hover:text-[#d4a93a] transition-colors">Contact Us</a></li>
              <li><a href="#privacy-policy" className="hover:text-[#d4a93a] transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-[#d4a93a] transition-colors">Terms &amp; Condition</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-[#d4a93a] shrink-0" />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-[#d4a93a] shrink-0" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-[#d4a93a] break-all">{CONTACT.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-[#d4a93a] shrink-0" />
                <div>
                  <a href={`tel:${CONTACT.phone1}`} className="block hover:text-[#d4a93a]">{CONTACT.phone1}</a>
                  <a href={`tel:${CONTACT.phone2}`} className="block hover:text-[#d4a93a]">{CONTACT.phone2}</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-[#d4a93a] shrink-0" />
                <div>
                  Mon to Sat: 09:30 AM to 05:30 PM<br />
                  Sun: 09:30 AM to 01:00 PM
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>Copyright 2024 Thulasitheertham Ayurveda. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#privacy-policy" className="hover:text-[#d4a93a]">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#d4a93a]">Terms &amp; Condition</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// FLOATING BUTTONS
// ============================================================
function FloatingButtons() {
  return (
    <a
      href="#"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Header scrolled={scrolled} />
      <main className="flex-1">
        <Hero />
        <Steps />
        <About />
        <WhyChoose />
        <Treatments />
        <Doctors />
        <Gallery />
        <Testimonials />
        <News />
        <Contact />
        <Legal />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
