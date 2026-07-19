import {
  Leaf,
  Phone,
  Mail,
  MapPin,
  Clock,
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
  MessageCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StickyHeader } from "@/components/site/StickyHeader";
import { Gallery } from "@/components/site/Gallery";
import { AppointmentForm } from "@/components/site/AppointmentForm";
import { HeroSideCard } from "@/components/site/HeroSideCard";

import {
  CONTACT,
  NAV_LINKS,
  TREATMENT_MENU,
  HERO,
  STATS,
  STEPS,
  ABOUT_PARAGRAPHS,
  WHY_CHOOSE,
  TREATMENTS,
  DOCTORS,
  TESTIMONIALS,
  NEWS,
  QUOTES,
  FOOTER_ABOUT,
} from "@/lib/site-content";

const WHY_ICONS = [Sparkles, Heart, Stethoscope, ShieldCheck, Activity, Award];
const TREATMENT_ICONS = [Activity, Apple, Baby, Brain, Wind, Flower2, Droplets, Flower2, Stethoscope];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <StickyHeader />

      <main className="flex-1">
        {/* HERO - 2-column on desktop, single column on mobile */}
        <section id="home" className="relative overflow-hidden" aria-label="Welcome to Thulasi Theertham Ayurveda Hospital">
          <div className="absolute inset-0 -z-10">
            <img
              src="/images/uploads/about/banner.jpg"
              alt="Ayurvedic herbs, mortar and pestle, flowers and natural remedies arranged on a wooden surface"
              className="h-full w-full object-cover"
              fetchPriority="high"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#fbf8ef]/95 via-[#fbf8ef]/85 to-[#fbf8ef]/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#fbf8ef] via-transparent to-transparent" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20 lg:py-28">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* LEFT: Marketing copy + CTAs + stats */}
              <div className="lg:col-span-7 max-w-2xl">
                <div className="mb-4 sm:mb-5">
                  <Badge variant="outline" className="bg-[#fbf8ef]/70 backdrop-blur border-[#2f5d3a]/30 text-[#2f5d3a]">
                    <Leaf className="h-3 w-3 mr-1.5" /> {HERO.eyebrow}
                  </Badge>
                </div>

                <h1 className="font-[family-name:var(--font-serif-display)] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.05] text-[#1f1810] text-balance">
                  {HERO.titleLine1}{" "}
                  <span className="text-[#2f5d3a]">{HERO.titleLine2}</span>
                </h1>

                <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[#3a2e1f]/80 text-pretty leading-relaxed">
                  {HERO.subtitle}
                </p>

                <p className="mt-4 text-sm sm:text-base text-[#a4471f] font-medium italic">
                  {HERO.trustLine}
                </p>

                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <Button asChild size="lg" className="bg-[#2f5d3a] hover:bg-[#244a2e] text-white shadow-lg hover:shadow-xl text-base h-11 sm:h-12 px-6 sm:px-7">
                    <a href={HERO.primaryCta.href}>
                      {HERO.primaryCta.label} <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="text-base h-11 sm:h-12 px-6 sm:px-7 bg-[#fbf8ef]/70 backdrop-blur border-[#2f5d3a]/30 text-[#2f5d3a] hover:bg-[#2f5d3a]/5">
                    <a href={HERO.secondaryCta.href}>{HERO.secondaryCta.label}</a>
                  </Button>
                </div>

                <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {STATS.map((s) => (
                    <div key={s.label} className="rounded-xl bg-[#fbf8ef]/70 backdrop-blur border border-[#2f5d3a]/10 px-3 py-2 sm:px-4 sm:py-3">
                      <div className="text-2xl sm:text-3xl font-semibold text-[#2f5d3a] tabular-nums lining-nums">{s.value}</div>
                      <div className="text-[10px] sm:text-xs text-[#6b5a3e] mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: Conversion card (desktop and tablet only - mobile hides to keep hero lean) */}
              <div className="lg:col-span-5 hidden lg:block">
                <HeroSideCard />
              </div>
            </div>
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

        {/* STEPS */}
        <section className="py-12 sm:py-16 bg-[#fbf8ef]" aria-label="How to get started at Thulasi Theertham">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
              {STEPS.map((s) => (
                <Card key={s.step} className="h-full border-[#2f5d3a]/15 hover:shadow-lg hover:border-[#2f5d3a]/30 transition-shadow">
                  <CardContent className="p-5 sm:p-7">
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="text-3xl sm:text-4xl font-light text-[#a4471f] tabular-nums lining-nums">{s.step}</span>
                      <h3 className="font-[family-name:var(--font-serif-display)] text-lg sm:text-xl font-semibold text-[#2f5d3a]">{s.title}</h3>
                    </div>
                    <p className="text-sm sm:text-base text-[#3a2e1f]/70 leading-relaxed">{s.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-16 sm:py-24 lg:py-32" aria-label="About Thulasi Theertham Ayurveda Hospital">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-start">
              <div className="relative lg:sticky lg:top-24">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src="/images/uploads/about/abtimg.png"
                    alt="Ayurvedic herbs, mortar and pestle with traditional remedies at Thulasi Theertham"
                    className="w-full h-[400px] sm:h-[520px] object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="absolute -bottom-6 -right-2 sm:-right-6 w-44 sm:w-60 bg-[#fbf8ef] rounded-xl sm:rounded-2xl shadow-xl border border-[#2f5d3a]/10 p-4 sm:p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-full bg-[#a4471f] flex items-center justify-center">
                      <Award className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-[#2f5d3a] leading-tight">Vaidyaratnam</div>
                      <div className="text-xs text-[#6b5a3e]">Authorised Dealer</div>
                    </div>
                  </div>
                  <p className="text-xs text-[#3a2e1f]/70 mt-1">Genuine classical and patent Ayurvedic medicines.</p>
                </div>
              </div>

              <div>
                <div className="mb-3 sm:mb-4">
                  <Badge variant="outline" className="border-[#2f5d3a]/30 text-[#2f5d3a]">
                    <Sparkles className="h-3 w-3 mr-1.5" /> About Thulasi Theertham
                  </Badge>
                </div>
                <h2 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance leading-tight">
                  A hospital that heals, not merely treats
                </h2>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#a4471f] font-medium">
                  Welcome to Thulasi Theertham Ayurveda Hospital &amp; Yoga Center
                </p>

                {ABOUT_PARAGRAPHS.map((p, i) => (
                  <p key={i} className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/75 leading-relaxed">
                    {p}
                  </p>
                ))}

                <div className="mt-6 sm:mt-8 grid sm:grid-cols-2 gap-4">
                  <Card className="border-[#2f5d3a]/15">
                    <CardContent className="p-5">
                      <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold text-[#2f5d3a] mb-3 flex items-center gap-2">
                        <Clock className="h-4 w-4" /> Working Hours
                      </h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex justify-between gap-3 text-[#3a2e1f]/75 tabular-nums lining-nums">
                          <span>{CONTACT.hoursWeekdayLabel}</span>
                          <span className="text-[#3a2e1f]/90 font-medium text-right">{CONTACT.hoursWeekday}</span>
                        </li>
                        <li className="flex justify-between gap-3 text-[#3a2e1f]/75 tabular-nums lining-nums">
                          <span>{CONTACT.hoursSaturdayLabel}</span>
                          <span className="text-[#3a2e1f]/90 font-medium text-right">{CONTACT.hoursSaturday}</span>
                        </li>
                        <li className="flex justify-between gap-3 text-[#3a2e1f]/75 tabular-nums lining-nums">
                          <span>{CONTACT.hoursSundayLabel}</span>
                          <span className="text-[#3a2e1f]/90 font-medium text-right">{CONTACT.hoursSunday}</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-[#a4471f] text-white border-transparent">
                    <CardContent className="p-5">
                      <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold mb-2 flex items-center gap-2">
                        <Phone className="h-4 w-4" /> Emergency Case
                      </h3>
                      <p className="text-sm text-white/85 mb-3">In an emergency condition, time is precious. Please feel free to contact us at</p>
                      <a href={`tel:${CONTACT.emergency}`} className="text-xl sm:text-2xl font-semibold hover:text-[#f4d27a] transition-colors tabular-nums lining-nums">
                        {CONTACT.phone2Display}
                      </a>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-6 sm:mt-8">
                  <Button asChild className="bg-[#2f5d3a] hover:bg-[#244a2e] text-white shadow-md">
                    <a href="#treatments">Discover Our Treatments <ArrowRight className="ml-2 h-4 w-4" /></a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="py-16 sm:py-24 lg:py-32 bg-[#2f5d3a] text-white relative overflow-hidden" aria-label="Why choose Thulasi Theertham">
          <div className="absolute inset-0 bg-leaf-pattern opacity-20" />
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#d4a93a]/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#a4471f]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <div className="mb-3 sm:mb-4">
                <Badge variant="outline" className="border-[#d4a93a] text-[#d4a93a] bg-[#d4a93a]/15">
                  <Heart className="h-3 w-3 mr-1.5" /> Why Thulasitheertham
                </Badge>
              </div>
              <h2 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-balance leading-tight text-white">
                Six reasons patients trust us with their healing
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed">
                We have spent four decades quietly perfecting the art and discipline of classical Kerala Ayurveda. No spa frills, no shortcuts. Just senior vaidyas, genuine medicines, and protocols designed around you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {WHY_CHOOSE.map((w, i) => {
                const Icon = WHY_ICONS[i] || Sparkles;
                return (
                  <Card key={w.title} className="h-full bg-white/10 backdrop-blur border-white/20 hover:bg-white/15 transition-colors">
                    <CardContent className="p-5 sm:p-7">
                      <div className="flex items-center gap-3 mb-3 sm:mb-4">
                        <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-[#d4a93a] text-[#1f1810] flex items-center justify-center">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-2xl sm:text-3xl font-light text-white/50 tabular-nums lining-nums">0{i + 1}</span>
                      </div>
                      <h3 className="font-[family-name:var(--font-serif-display)] text-lg sm:text-xl font-semibold mb-2 text-white">{w.title}</h3>
                      <p className="text-white/90 text-sm leading-relaxed">{w.desc}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* TREATMENTS */}
        <section id="treatments" className="py-16 sm:py-24 lg:py-32" aria-label="Ayurvedic treatments offered at Thulasi Theertham">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <div className="mb-3 sm:mb-4">
                <Badge variant="outline" className="border-[#a4471f]/40 text-[#a4471f]">
                  <Activity className="h-3 w-3 mr-1.5" /> Our Treatments
                </Badge>
              </div>
              <h2 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance leading-tight">
                Classical therapies, individually prescribed
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70 leading-relaxed">
                There is no off-the-shelf Ayurveda here. Every protocol begins with the classical ashtasthana pariksha, the eight-fold examination, and is then built around your prakriti (constitution) and vikriti (current imbalance). Reviewed daily. Adjusted as you respond. Not a packaged spa ritual.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {TREATMENTS.map((t, i) => {
                const Icon = TREATMENT_ICONS[i] || Activity;
                return (
                  <article key={t.title} className="group">
                    <Card className="h-full overflow-hidden border-[#2f5d3a]/15 hover:border-[#2f5d3a]/40 hover:shadow-xl transition-all duration-300">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#2f5d3a]/5">
                        <img
                          src={t.image}
                          alt={t.alt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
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
                  </article>
                );
              })}
            </div>

            <div className="mt-10 sm:mt-12 text-center">
              <Button asChild size="lg" className="bg-[#2f5d3a] hover:bg-[#244a2e] text-white shadow-md">
                <a href="#contact">
                  <Calendar className="h-4 w-4 mr-2" /> Book Your Treatment Plan
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* DOCTORS */}
        <section id="doctors" className="py-16 sm:py-24 lg:py-32 bg-[#f3edda]/50" aria-label="Our doctors at Thulasi Theertham">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <div className="mb-3 sm:mb-4">
                <Badge variant="outline" className="border-[#2f5d3a]/30 text-[#2f5d3a]">
                  <Users className="h-3 w-3 mr-1.5" /> Our Doctors
                </Badge>
              </div>
              <h2 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance leading-tight">
                Senior vaidyas who actually read your pulse
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70 leading-relaxed">
                Our physicians carry years of bedside practice and treat every patient as a whole person, not a diagnosis. Complex cases are reviewed by the team, not just by a single doctor.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {DOCTORS.map((d) => (
                <Card key={d.name} className="group h-full overflow-hidden border-[#2f5d3a]/15 hover:shadow-xl transition-shadow duration-300">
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
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="py-16 sm:py-24 lg:py-32" aria-label="Gallery of Thulasi Theertham Ayurveda Hospital">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <div className="mb-3 sm:mb-4">
                <Badge variant="outline" className="border-[#a4471f]/40 text-[#a4471f]">
                  <Sparkles className="h-3 w-3 mr-1.5" /> Creative
                </Badge>
              </div>
              <h2 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
                Our Gallery
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70">
                A glimpse into our treatment rooms, the inauguration of the hospital and the medical camps we have held in the community.
              </p>
            </div>

            <Gallery />
          </div>
        </section>

        {/* TESTIMONIALS - with patient photos */}
        <section id="testimonials" className="py-16 sm:py-24 lg:py-32 bg-[#2f5d3a] text-white relative overflow-hidden" aria-label="Patient testimonials">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#d4a93a]/15 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#a4471f]/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <div className="mb-3 sm:mb-4">
                <Badge variant="outline" className="border-[#d4a93a]/50 text-[#d4a93a] bg-[#d4a93a]/10">
                  <Quote className="h-3 w-3 mr-1.5" /> Patient Stories
                </Badge>
              </div>
              <h2 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-balance leading-tight">
                In their own words
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed">
                Real patients, real outcomes. These are unedited accounts from people who came to Thulasi Theertham with chronic conditions and left with measurable relief.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
              {TESTIMONIALS.map((t) => (
                <Card key={t.name} className="h-full bg-white/10 backdrop-blur border-white/20 overflow-hidden">
                  <CardContent className="p-0">
                    {/* Top: photo + name + rating */}
                    <div className="flex items-center gap-4 p-5 sm:p-6 border-b border-white/20">
                      {t.photo ? (
                        <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full overflow-hidden ring-2 ring-[#d4a93a]/40 shrink-0">
                          <img
                            src={t.photo}
                            alt={`Photo of ${t.name}`}
                            className="h-full w-full object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      ) : (
                        <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-[#d4a93a] to-[#a4471f] flex items-center justify-center ring-2 ring-[#d4a93a]/40 shrink-0">
                          <span className="font-[family-name:var(--font-serif-display)] text-xl sm:text-2xl font-semibold text-white">
                            {t.name.replace(/^(Mrs|Mr|Ms|Dr)\.?\s*/, "").charAt(0)}
                          </span>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="font-[family-name:var(--font-serif-display)] text-lg sm:text-xl font-semibold text-white">{t.name}</div>
                        <div className="text-sm text-white/85">{t.role}, {t.location}</div>
                        <div className="flex mt-1.5">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-[#d4a93a] text-[#d4a93a]" />
                          ))}
                        </div>
                      </div>
                      <Quote className="h-7 w-7 sm:h-8 sm:w-8 text-[#d4a93a]/40 shrink-0" />
                    </div>
                    {/* Quote */}
                    <div className="p-5 sm:p-6">
                      <p className="text-white/90 leading-relaxed text-sm sm:text-base italic">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-10 sm:mt-14 grid md:grid-cols-2 gap-5 sm:gap-6">
              {QUOTES.map((q) => (
                <blockquote key={q.author} className="border-l-2 border-[#d4a93a] pl-5 sm:pl-6 py-2">
                  <p className="font-[family-name:var(--font-serif-display)] text-lg sm:text-xl italic text-white/95 leading-relaxed">{q.text}</p>
                  <footer className="mt-2 sm:mt-3 text-sm text-[#d4a93a] font-medium">- {q.author}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* NEWS */}
        <section id="news" className="py-16 sm:py-24 lg:py-32" aria-label="News and events at Thulasi Theertham">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <div className="mb-3 sm:mb-4">
                <Badge variant="outline" className="border-[#a4471f]/40 text-[#a4471f]">
                  <Calendar className="h-3 w-3 mr-1.5" /> News &amp; Events
                </Badge>
              </div>
              <h2 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance">
                Our news and events
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70">
                Free medical camps, the inauguration of our diabetes clinic, and articles on the relevance of Ayurveda in modern life.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {NEWS.map((n) => (
                <article key={n.title}>
                  <Card className="group h-full overflow-hidden border-[#2f5d3a]/15 hover:border-[#2f5d3a]/40 hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={n.image}
                        alt={n.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <Badge className="absolute top-3 left-3 bg-[#fbf8ef]/95 text-[#2f5d3a] border border-[#2f5d3a]/20 backdrop-blur">
                        {n.tag}
                      </Badge>
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 text-xs text-[#6b5a3e] mb-2 tabular-nums lining-nums">
                        <Calendar className="h-3.5 w-3.5" /> {n.date}
                      </div>
                      <h3 className="font-[family-name:var(--font-serif-display)] text-lg font-semibold text-[#1f1810] leading-snug tabular-nums lining-nums">{n.title}</h3>
                      <p className="mt-2 sm:mt-3 text-sm text-[#3a2e1f]/70 leading-relaxed line-clamp-4">{n.excerpt}</p>
                      <a href="#news" className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#2f5d3a] hover:gap-2.5 transition-all">
                        Read more <ArrowRight className="h-4 w-4" />
                      </a>
                    </CardContent>
                  </Card>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-[#f3edda]/50" aria-label="Contact Thulasi Theertham Ayurveda Hospital">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-14">
              <div className="lg:col-span-2">
                <div className="mb-3 sm:mb-4">
                  <Badge variant="outline" className="border-[#2f5d3a]/30 text-[#2f5d3a]">
                    <Mail className="h-3 w-3 mr-1.5" /> Get in touch
                  </Badge>
                </div>
                <h2 className="font-[family-name:var(--font-serif-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1f1810] text-balance leading-tight">
                  We are here, whichever way you reach us
                </h2>
                <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#3a2e1f]/70 leading-relaxed">
                  Call, email, message on WhatsApp, or fill the form. Our front desk responds within one working day. For emergencies, please call our hotline directly. Your first conversation with us is always with a physician, never a salesperson.
                </p>

                <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
                  <a href={`tel:${CONTACT.phone1}`} className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl sm:rounded-2xl bg-[#fbf8ef] border border-[#2f5d3a]/10 hover:border-[#2f5d3a]/30 transition-colors">
                    <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-[#2f5d3a] flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-[#6b5a3e]">Phone</div>
                      <div className="font-medium text-[#1f1810] tabular-nums lining-nums">{CONTACT.phone1Display}</div>
                      <div className="text-sm text-[#3a2e1f]/70 tabular-nums lining-nums">{CONTACT.phone2Display}</div>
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
                      <div className="text-sm text-[#3a2e1f]/70 tabular-nums lining-nums">{CONTACT.hoursWeekdayLabel} {CONTACT.hoursWeekday}, {CONTACT.hoursSundayLabel} {CONTACT.hoursSunday}</div>
                    </div>
                  </div>
                </div>

                <a
                  href="#"
                  className="mt-5 sm:mt-6 inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#25d366] text-white shadow-md hover:shadow-lg transition-shadow"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span className="font-medium">Chat with us on WhatsApp</span>
                </a>
              </div>

              <div className="lg:col-span-3">
                <AppointmentForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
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
                <a href="#" aria-label="Facebook" className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#d4a93a] hover:text-[#1f1810] flex items-center justify-center transition-colors text-xs font-semibold">FB</a>
                <a href="#" aria-label="Instagram" className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#d4a93a] hover:text-[#1f1810] flex items-center justify-center transition-colors text-xs font-semibold">IG</a>
                <a href="#" aria-label="YouTube" className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#d4a93a] hover:text-[#1f1810] flex items-center justify-center transition-colors text-xs font-semibold">YT</a>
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
                <li><a href="/legal" className="hover:text-[#d4a93a] transition-colors">Privacy Policy</a></li>
                <li><a href="/legal#terms" className="hover:text-[#d4a93a] transition-colors">Terms &amp; Condition</a></li>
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
                  <div className="tabular-nums lining-nums">
                    <a href={`tel:${CONTACT.phone1}`} className="block hover:text-[#d4a93a]">{CONTACT.phone1}</a>
                    <a href={`tel:${CONTACT.phone2}`} className="block hover:text-[#d4a93a]">{CONTACT.phone2}</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-4 w-4 mt-0.5 text-[#d4a93a] shrink-0" />
                  <div className="tabular-nums lining-nums">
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
              <a href="/legal" className="hover:text-[#d4a93a]">Privacy Policy</a>
              <a href="/legal#terms" className="hover:text-[#d4a93a]">Terms &amp; Condition</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="#"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  );
}
