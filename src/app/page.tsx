"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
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
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Gallery", href: "#gallery" },
  { label: "Stories", href: "#testimonials" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

const TREATMENTS = [
  {
    icon: Droplets,
    title: "Panchakarma Therapy",
    short: "Five-fold detoxification & rejuvenation",
    desc: "A signature Ayurvedic purification sequence — Vamana, Virechana, Basti, Nasya and Raktamokshana — designed to flush deep-seated toxins (ama) from the body's channels, restore doshic balance and renew cellular intelligence. Conducted under physician supervision in our fully-equipped Panchakarma theatre.",
    image: "/images/panchakarma.png",
    duration: "21–35 days",
    tag: "Signature",
  },
  {
    icon: Flower2,
    title: "Shirodhara",
    short: "Continuous warm oil stream on the forehead",
    desc: "A continuous stream of warm, herb-infused oil flows gently over the ajna marma (third eye), calming the nervous system, releasing stored stress, improving sleep quality and quieting an overactive mind. Especially effective for anxiety, insomnia, hypertension and chronic headaches.",
    image: "/images/shirodhara.png",
    duration: "45 min / session",
    tag: "Most loved",
  },
  {
    icon: Activity,
    title: "Neuromuscular Therapy",
    short: "Digital pressure & friction for musculoskeletal pain",
    desc: "A specialised manual therapy combining precise digital pressure, deep friction and traditional marma stimulation to release trigger points, lengthen contracted fascia and reset neuromuscular patterns. Provides durable relief from frozen shoulder, sciatica, cervical spondylitis and chronic back pain.",
    image: "/images/varicose.png",
    duration: "60 min / session",
    tag: "Pain relief",
  },
  {
    icon: Baby,
    title: "Garbhini Paricharya & Prasava Raksha",
    short: "Ayurvedic pre-natal & post-natal care",
    desc: "Following the classical Garbhini Paricharya protocol, our physicians guide expectant mothers through each trimester with diet, herbal tonics, gentle abhyanga and yoga. Post-delivery Prasava Raksha restores tone, rebuilds agni, supports lactation and helps the mother reclaim strength during the sacred 45-day sutika period.",
    image: "/images/garbhini.png",
    duration: "Trimester-wise",
    tag: "Mother & baby",
  },
  {
    icon: Heart,
    title: "Diabetes Reverse Program",
    short: "Lifestyle + herb + detox protocol for Type 2",
    desc: "A structured 90-day program that addresses the root kapha-medas imbalance behind Type 2 diabetes. Combines personalised ahara (diet), vihara (daily routine), specific kashayas, yoga therapy and a phased Panchakarma to progressively reduce dependency on medication under physician oversight.",
    image: "/images/herbs.png",
    duration: "90 days",
    tag: "Lifestyle",
  },
  {
    icon: Wind,
    title: "Varicose Vein Treatment",
    short: "Herbal paste, leech & oil therapy for venous flow",
    desc: "A multi-modal protocol using herbal lepam, localized dhara, siravedha and traditional rakta mokshana where indicated, alongside graduated compression and limb-care education. Relieves heaviness, swelling and skin changes while improving venous return and preventing recurrence.",
    image: "/images/varicose.png",
    duration: "3–6 weeks",
    tag: "Vascular",
  },
  {
    icon: Brain,
    title: "Yoga & Meditation",
    short: "Asana, pranayama & dhyana for mind-body harmony",
    desc: "Daily sessions led by certified instructors, woven around your prakriti and current vikriti. Includes sukshma vyayama, therapeutic asana, pranayama, yoga nidra and guided meditation. Enhances the clinical outcome of every Ayurvedic treatment by strengthening the mind-body connection.",
    image: "/images/yoga.png",
    duration: "60 min / session",
    tag: "Daily",
  },
  {
    icon: Apple,
    title: "Diet & Lifestyle Counselling",
    short: "Personalised ahara-vihara based on prakriti",
    desc: "Our vaidyas translate classical Ayurvedic nutrition into a practical, modern, regional meal plan — six rasa-balanced, seasonally-adjusted and aligned with your dosha. Paired with dinacharya (daily routine) and ritucharya (seasonal routine) coaching for sustained well-being beyond the clinic.",
    image: "/images/about.png",
    duration: "1 hr consult",
    tag: "Guidance",
  },
];

const DOCTORS = [
  {
    name: "Dr. P. N. Jayasingh",
    role: "Chief Physician & Founder",
    image: "/images/doctor1.png",
    bio: "Four decades of clinical practice in classical Kerala Ayurveda, with special expertise in Panchakarma, neurological disorders and chronic lifestyle diseases. A mentor to a generation of young vaidyas.",
    exp: "40+ years",
  },
  {
    name: "Dr. P. S. Venugopal",
    role: "Senior Consultant — Panchakarma",
    image: "/images/doctor3.png",
    bio: "Specialises in classical Panchakarma protocols, neuromuscular therapy and pain management. Known for meticulous diagnosis and individualised treatment design rooted in traditional ashtasthana pariksha.",
    exp: "20+ years",
  },
  {
    name: "Dr. Soumya R. Rajan",
    role: "Consultant — Internal Medicine",
    image: "/images/doctor3.png",
    bio: "Integrates classical Ayurveda with modern diagnostics for metabolic and autoimmune conditions. Leads the Diabetes Reverse Program and women's health initiatives at the hospital.",
    exp: "12+ years",
  },
  {
    name: "Dr. Veena Venugopal S.",
    role: "Consultant — Garbhini & Stri Roga",
    image: "/images/doctor4.png",
    bio: "An expert in antenatal and postnatal Ayurvedic care, infertility and gynaecological disorders. Combines a warm, patient-first approach with rigorous classical protocols and yoga therapy.",
    exp: "15+ years",
  },
];

const WHY_CHOOSE = [
  {
    icon: Sparkles,
    title: "Touch of Tradition",
    desc: "A pioneering role in re-establishing ancient Kerala Ayurvedic wisdom, validated through modern clinical research and decades of bedside practice.",
  },
  {
    icon: Heart,
    title: "Affordable Patient Care",
    desc: "Best-in-class Ayurvedic healthcare at honest prices — ensuring the healing science remains within reach of every seeker who needs it.",
  },
  {
    icon: Stethoscope,
    title: "Expert Vaidyas",
    desc: "Treatment always under the supervision of senior physicians with 12 to 40+ years of classical Ayurvedic practice and continuous training.",
  },
  {
    icon: ShieldCheck,
    title: "Authentic Medicines",
    desc: "Authorised dealership with Vaidyaratnam Ashtavaidyan Thaikkattu Mooss — Vaidyaratnam Oushadhasala — for genuine classical and patent formulations.",
  },
  {
    icon: Activity,
    title: "Fully-Equipped Panchakarma Theatre",
    desc: "Purpose-built treatment rooms with massage tables, steam chambers, shirodhara vessels and vasthi equipment — designed for hygiene, dignity and silence.",
  },
  {
    icon: Award,
    title: "Trusted by Patients Worldwide",
    desc: "Patients from across India, the Gulf, Europe and North America return year after year for the consistency of care and depth of clinical insight.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I underwent Panchakarma at Thulasitheertham in September 2023 for cervical spondylitis. The treatment was great and my spondylitis is completely cured — I feel more rejuvenated than I have in a decade. The doctor was patient and the staff were skilled and professional. Thanks to the entire team for their quality of service.",
    name: "Mr. Sunil",
    location: "USA · Software Engineer",
  },
  {
    quote:
      "This place is run with thorough professionalism. The doctors and staff are caring, thoughtful and so very patient. I underwent a 60-day Panchakarma for fibromyalgia and a slipped disc, and I was guided clearly and realistically from the very beginning on what to expect and how much relief I would get. I'm satisfied enough to give them a 5-star rating.",
    name: "Mrs. Debara",
    location: "Hyderabad · General Manager",
  },
  {
    quote:
      "After years of relying on painkillers for varicose veins, the herbal lepam and dhara at Thulasitheertham gave me real, lasting relief. The team explained every step of the protocol and the diet plan kept me on track long after I went home.",
    name: "Mrs. Lakshmi",
    location: "Bengaluru · Retired Teacher",
  },
];

const NEWS = [
  {
    date: "29 Jun 2024",
    title: "Free Medical Camp at Kudassanad",
    excerpt:
      "On 29th June 2024, a free medical camp was held at the Ramanat Kudumba Yogam Hall, Kudassanad — organised for the local community with full physician consultations and free medicines.",
    image: "/images/news1.png",
    tag: "Camp",
  },
  {
    date: "28 Jan 2024",
    title: "Diabetes Clinic Inauguration",
    excerpt:
      "Thulasitheertham Ayurveda & Naturopathy Clinic, Pandalam, in association with M/s Vaidyaratnam, inaugurated a dedicated Diabetes Reverse Clinic with a free Ayurvedic medical camp.",
    image: "/images/news2.png",
    tag: "Clinic",
  },
  {
    date: "12 Mar 2024",
    title: "Relevance of Ayurveda in the Modern World",
    excerpt:
      "Ayurveda is considered to be the oldest continuously-practised system of medicine — and its principles are remarkably well-aligned with the chronic-disease challenges of the modern world.",
    image: "/images/herbs.png",
    tag: "Article",
  },
];

const GALLERY = [
  { src: "/images/panchakarma.png", label: "Panchakarma Theatre" },
  { src: "/images/shirodhara.png", label: "Shirodhara in Progress" },
  { src: "/images/gallery1.png", label: "Traditional Pharmacy" },
  { src: "/images/gallery2.png", label: "Herbal Steam Chamber" },
  { src: "/images/gallery3.png", label: "Brass Shirodhara Vessel" },
  { src: "/images/gallery4.png", label: "Fresh Herbal Materia Medica" },
  { src: "/images/herbs.png", label: "Classical Formulations" },
  { src: "/images/yoga.png", label: "Yoga & Meditation Deck" },
];

const STATS = [
  { value: "40+", label: "Years of Practice" },
  { value: "25k+", label: "Patients Healed" },
  { value: "8", label: "Signature Therapies" },
  { value: "12", label: "Countries Reached" },
];

// ============================================================
// PAGE
// ============================================================
export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [appointmentSent, setAppointmentSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };
  const item = prefersReduced
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
      };

  function handleAppointment(e: React.FormEvent) {
    e.preventDefault();
    setAppointmentSent(true);
    setTimeout(() => setAppointmentSent(false), 4000);
  }

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      {/* ===== Top contact bar ===== */}
      <div className="hidden md:block bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a href="mailto:info@thulasitheerthamayurveda.com" className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Mail className="h-3.5 w-3.5" /> info@thulasitheerthamayurveda.com
            </a>
            <a href="tel:+919400905525" className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Phone className="h-3.5 w-3.5" /> +91 94009 05525
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> Mon–Sat 9:30 AM – 5:30 PM · Sun 9:30 AM – 1:00 PM
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span>Follow us</span>
            <a href="#" aria-label="Facebook" className="hover:text-accent transition-colors"><Facebook className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="Instagram" className="hover:text-accent transition-colors"><Instagram className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="YouTube" className="hover:text-accent transition-colors"><Youtube className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>

      {/* ===== Header / Nav ===== */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-md shadow-warm border-b border-border/60" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between h-20">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative h-12 w-12 rounded-full gradient-sage flex items-center justify-center shadow-warm transition-transform group-hover:scale-105">
                <Leaf className="h-6 w-6 text-primary-foreground" strokeWidth={2.2} />
              </div>
              <div className="leading-tight">
                <div className="font-display text-xl font-semibold text-primary">Thulasi Theertham</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Ayurveda Hospital & Yoga Center</div>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-3.5 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 transition-all"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button asChild className="hidden sm:inline-flex gradient-terra text-primary-foreground shadow-warm hover:shadow-warm-lg">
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
                <SheetContent side="right" className="w-[300px] sm:w-[360px]">
                  <SheetHeader>
                    <SheetTitle className="flex items-center gap-2">
                      <Leaf className="h-5 w-5 text-primary" /> Menu
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="mt-6 flex flex-col gap-1">
                    {NAV_LINKS.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-foreground/80 hover:bg-primary/5 hover:text-primary transition-colors"
                      >
                        {l.label}
                        <ChevronRight className="h-4 w-4 opacity-50" />
                      </a>
                    ))}
                  </nav>
                  <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <p className="text-sm font-medium text-primary mb-1">Talk to us</p>
                    <a href="tel:+919400905525" className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary">
                      <Phone className="h-4 w-4" /> +91 94009 05525
                    </a>
                    <a href="mailto:info@thulasitheerthamayurveda.com" className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary mt-1">
                      <Mail className="h-4 w-4" /> info@thulasitheerthamayurveda.com
                    </a>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ===== HERO ===== */}
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img src="/images/hero.png" alt="" aria-hidden className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-background/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:py-36">
            <motion.div
              initial="hidden"
              animate="show"
              variants={container}
              className="max-w-3xl"
            >
              <motion.div variants={item}>
                <Badge variant="outline" className="mb-5 bg-background/70 backdrop-blur border-primary/30 text-primary">
                  <Leaf className="h-3 w-3 mr-1.5" /> Authentic Kerala Ayurveda · Since 1985
                </Badge>
              </motion.div>
              <motion.h1
                variants={item}
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] text-foreground text-balance"
              >
                Where Ancient <span className="text-gradient-sage">Wisdom</span> Heals Modern Lives
              </motion.h1>
              <motion.p variants={item} className="mt-6 text-lg md:text-xl text-foreground/75 text-pretty max-w-2xl">
                Thulasi Theertham Ayurveda Hospital & Yoga Center is a sanctuary of authentic healing in Pandalam — blending classical Panchakarma, marma therapy and yoga to restore balance of body, mind and soul.
              </motion.p>
              <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="gradient-sage text-primary-foreground shadow-warm-lg hover:shadow-warm text-base h-12 px-7">
                  <a href="#contact">
                    Book a Consultation <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-base h-12 px-7 bg-background/70 backdrop-blur border-primary/30">
                  <a href="#treatments">Explore Treatments</a>
                </Button>
              </motion.div>

              <motion.div variants={item} className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
                {STATS.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-background/70 backdrop-blur border border-primary/10 px-4 py-3">
                    <div className="font-display text-3xl font-semibold text-primary">{s.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Marquee strip */}
          <div className="border-y border-primary/15 bg-primary/5 overflow-hidden">
            <div className="flex whitespace-nowrap animate-marquee py-3">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex items-center gap-8 px-4 text-sm text-foreground/60">
                  {["Panchakarma Therapy", "Shirodhara", "Neuromuscular Therapy", "Garbhini Paricharya", "Diabetes Reverse Program", "Varicose Vein Treatment", "Yoga & Meditation", "Diet & Lifestyle Counselling"].map((t) => (
                    <span key={t} className="flex items-center gap-3">
                      <Leaf className="h-3.5 w-3.5 text-primary/70" />
                      <span className="uppercase tracking-wider">{t}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ABOUT ===== */}
        <section id="about" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-warm-lg">
                  <img src="/images/about.png" alt="Ayurvedic ingredients" className="w-full h-[520px] object-cover" />
                </div>
                <div className="absolute -bottom-8 -right-4 lg:-right-8 w-48 lg:w-60 bg-background rounded-2xl shadow-warm-lg border border-primary/10 p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-full gradient-terra flex items-center justify-center">
                      <Award className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-display text-2xl font-semibold text-primary">40+</div>
                      <div className="text-xs text-muted-foreground">Years of Service</div>
                    </div>
                  </div>
                  <p className="text-xs text-foreground/70 mt-2">Trusted by patients from 12+ countries</p>
                </div>
                <div className="absolute -top-6 -left-4 hidden lg:flex h-20 w-20 rounded-full bg-accent/20 items-center justify-center animate-float-slow">
                  <Leaf className="h-9 w-9 text-primary" />
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={container}
              >
                <motion.div variants={item}>
                  <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                    <Sparkles className="h-3 w-3 mr-1.5" /> Welcome to Thulasi Theertham
                  </Badge>
                </motion.div>
                <motion.h2 variants={item} className="font-display text-4xl lg:text-5xl font-semibold text-foreground text-balance">
                  A hospital that heals, not merely treats
                </motion.h2>
                <motion.p variants={item} className="mt-5 text-foreground/70 text-lg leading-relaxed">
                  At Thulasi Theertham we provide authentic Ayurvedic treatments and therapies to help you achieve optimal health and well-being. Our out-patient facility, based in Pandalam — the educational and cultural capital of Central Travancore — delivers premium healthcare in a serene, sattvic environment.
                </motion.p>
                <motion.p variants={item} className="mt-4 text-foreground/70 leading-relaxed">
                  Thulasitheertham is an integrated healthcare centre focused on holistic healing through the timeless knowledge of Ayurveda. It is not merely a treatment to cure disease — it plays a powerful preventive role, keeping disease at bay by maintaining body, mind and soul in a state of vibrant balance.
                </motion.p>

                <motion.div variants={item} className="mt-8 grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: Heart, t: "Sattvic Healing Space", d: "A calm, dignified clinic designed for silence and recovery." },
                    { icon: Stethoscope, t: "Personalised Protocols", d: "Every treatment plan is built around your prakriti and vikriti." },
                    { icon: ShieldCheck, t: "Genuine Classical Medicines", d: "Authorised Vaidyaratnam dealership for authentic formulations." },
                    { icon: Activity, t: "Integrated Yoga Therapy", d: "Daily yoga & meditation woven into every clinical journey." },
                  ].map((f) => (
                    <div key={f.t} className="flex gap-3">
                      <div className="mt-1 h-9 w-9 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                        <f.icon className="h-4.5 w-4.5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{f.t}</div>
                        <div className="text-sm text-muted-foreground mt-0.5">{f.d}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>

                <motion.div variants={item} className="mt-8 flex items-center gap-6">
                  <Button asChild className="gradient-sage text-primary-foreground shadow-warm">
                    <a href="#treatments">Discover Our Treatments <ArrowRight className="ml-2 h-4 w-4" /></a>
                  </Button>
                  <a href="tel:+918330013225" className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary">
                    <span className="flex h-10 w-10 rounded-full bg-secondary/10 items-center justify-center"><Phone className="h-4 w-4 text-secondary" /></span>
                    <span>+91 83300 13225<br /><span className="text-xs text-muted-foreground">Emergency line</span></span>
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== WHY CHOOSE US ===== */}
        <section className="py-24 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-leaf-pattern opacity-30" />
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="max-w-3xl mb-14"
            >
              <motion.div variants={item}>
                <Badge variant="outline" className="mb-4 border-accent/50 text-accent bg-accent/10">
                  <Heart className="h-3 w-3 mr-1.5" /> Why Thulasi Theertham
                </Badge>
              </motion.div>
              <motion.h2 variants={item} className="font-display text-4xl lg:text-5xl font-semibold text-balance">
                Six reasons patients trust us with their healing
              </motion.h2>
              <motion.p variants={item} className="mt-5 text-primary-foreground/75 text-lg">
                We have spent four decades quietly perfecting the art and discipline of classical Kerala Ayurveda — and it shows in every detail of how we care for you.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {WHY_CHOOSE.map((w, i) => (
                <motion.div key={w.title} variants={item}>
                  <Card className="h-full bg-primary-foreground/5 backdrop-blur border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all hover:-translate-y-1">
                    <CardContent className="p-7">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="h-11 w-11 rounded-xl bg-accent text-accent-foreground flex items-center justify-center">
                          <w.icon className="h-5 w-5" />
                        </div>
                        <span className="font-display text-3xl font-light text-primary-foreground/30">0{i + 1}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold mb-2">{w.title}</h3>
                      <p className="text-primary-foreground/70 text-sm leading-relaxed">{w.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== TREATMENTS ===== */}
        <section id="treatments" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="max-w-3xl mb-14"
            >
              <motion.div variants={item}>
                <Badge variant="outline" className="mb-4 border-secondary/40 text-secondary">
                  <Activity className="h-3 w-3 mr-1.5" /> Our Treatments
                </Badge>
              </motion.div>
              <motion.h2 variants={item} className="font-display text-4xl lg:text-5xl font-semibold text-foreground text-balance">
                Classical therapies, individually prescribed
              </motion.h2>
              <motion.p variants={item} className="mt-5 text-foreground/70 text-lg">
                Every protocol begins with ashtasthana pariksha — the eight-fold Ayurvedic examination — so your treatment plan is as unique as your prakriti.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {TREATMENTS.map((t) => (
                <motion.article key={t.title} variants={item}>
                  <Card className="group h-full overflow-hidden border-border/60 hover:border-primary/40 hover:shadow-warm-lg transition-all duration-300">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={t.image}
                        alt={t.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <Badge className="absolute top-3 left-3 bg-background/90 text-primary border border-primary/20 backdrop-blur">
                        {t.tag}
                      </Badge>
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                        <div className="flex items-center gap-2 text-primary-foreground">
                          <div className="h-8 w-8 rounded-lg bg-primary/80 backdrop-blur flex items-center justify-center">
                            <t.icon className="h-4 w-4" />
                          </div>
                        </div>
                        <span className="text-[11px] text-primary-foreground/80 bg-black/40 backdrop-blur px-2 py-1 rounded-md">
                          {t.duration}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-display text-lg font-semibold text-foreground">{t.title}</h3>
                      <p className="text-xs text-secondary font-medium mt-1">{t.short}</p>
                      <p className="text-sm text-muted-foreground mt-3 leading-relaxed line-clamp-4">{t.desc}</p>
                    </CardContent>
                  </Card>
                </motion.article>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-12 text-center"
            >
              <Button asChild size="lg" className="gradient-sage text-primary-foreground shadow-warm">
                <a href="#contact">
                  <Calendar className="h-4 w-4 mr-2" /> Book Your Treatment Plan
                </a>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* ===== DOCTORS ===== */}
        <section id="doctors" className="py-24 lg:py-32 bg-muted/40">
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="max-w-3xl mb-14"
            >
              <motion.div variants={item}>
                <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                  <Users className="h-3 w-3 mr-1.5" /> Our Vaidyas
                </Badge>
              </motion.div>
              <motion.h2 variants={item} className="font-display text-4xl lg:text-5xl font-semibold text-foreground text-balance">
                Healers with decades of bedside wisdom
              </motion.h2>
              <motion.p variants={item} className="mt-5 text-foreground/70 text-lg">
                Our physicians combine classical Kerala Ayurvedic training with continuous modern learning — and treat every patient as a whole person, not a diagnosis.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {DOCTORS.map((d) => (
                <motion.div key={d.name} variants={item}>
                  <Card className="group h-full overflow-hidden border-border/60 hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="relative aspect-[3/4] overflow-hidden bg-primary/5">
                      <img src={d.image} alt={d.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <Badge className="absolute top-3 right-3 bg-background/90 text-primary border border-primary/20 backdrop-blur">
                        {d.exp}
                      </Badge>
                      <div className="absolute bottom-4 left-4 right-4 text-primary-foreground">
                        <h3 className="font-display text-xl font-semibold leading-tight">{d.name}</h3>
                        <p className="text-sm text-primary-foreground/85">{d.role}</p>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <p className="text-sm text-muted-foreground leading-relaxed">{d.bio}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== GALLERY ===== */}
        <section id="gallery" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="max-w-3xl mb-14"
            >
              <motion.div variants={item}>
                <Badge variant="outline" className="mb-4 border-secondary/40 text-secondary">
                  <Sparkles className="h-3 w-3 mr-1.5" /> Inside Thulasi Theertham
                </Badge>
              </motion.div>
              <motion.h2 variants={item} className="font-display text-4xl lg:text-5xl font-semibold text-foreground text-balance">
                A glimpse of our healing spaces
              </motion.h2>
              <motion.p variants={item} className="mt-5 text-foreground/70 text-lg">
                Step into our Panchakarma theatre, traditional pharmacy and yoga deck — every corner designed for calm.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {GALLERY.map((g, i) => (
                <motion.figure
                  key={g.src + i}
                  variants={item}
                  className={`group relative overflow-hidden rounded-2xl ${
                    i % 5 === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square sm:aspect-auto" : "aspect-square"
                  }`}
                >
                  <img
                    src={g.src}
                    alt={g.label}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <figcaption className="absolute bottom-3 left-3 right-3 text-primary-foreground text-sm font-medium translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {g.label}
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section id="testimonials" className="py-24 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="max-w-3xl mb-14"
            >
              <motion.div variants={item}>
                <Badge variant="outline" className="mb-4 border-accent/50 text-accent bg-accent/10">
                  <Quote className="h-3 w-3 mr-1.5" /> Patient Stories
                </Badge>
              </motion.div>
              <motion.h2 variants={item} className="font-display text-4xl lg:text-5xl font-semibold text-balance">
                Healing that travels across the world
              </motion.h2>
              <motion.div variants={item} className="mt-6 flex items-center gap-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-primary-foreground/80 text-sm">Rated 5/5 by patients across 12+ countries</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="grid md:grid-cols-3 gap-6"
            >
              {TESTIMONIALS.map((t) => (
                <motion.div key={t.name} variants={item}>
                  <Card className="h-full bg-primary-foreground/5 backdrop-blur border-primary-foreground/15">
                    <CardContent className="p-7 flex flex-col h-full">
                      <Quote className="h-9 w-9 text-accent mb-4" />
                      <p className="text-primary-foreground/90 leading-relaxed flex-1">{t.quote}</p>
                      <div className="mt-6 pt-5 border-t border-primary-foreground/15">
                        <div className="font-display text-lg font-semibold">{t.name}</div>
                        <div className="text-sm text-primary-foreground/70">{t.location}</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== NEWS ===== */}
        <section id="news" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="max-w-3xl mb-14"
            >
              <motion.div variants={item}>
                <Badge variant="outline" className="mb-4 border-secondary/40 text-secondary">
                  <Calendar className="h-3 w-3 mr-1.5" /> News & Events
                </Badge>
              </motion.div>
              <motion.h2 variants={item} className="font-display text-4xl lg:text-5xl font-semibold text-foreground text-balance">
                From our community & clinic
              </motion.h2>
              <motion.p variants={item} className="mt-5 text-foreground/70 text-lg">
                Free medical camps, awareness talks, new clinic launches and reflections on Ayurveda in modern life.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={container}
              className="grid md:grid-cols-3 gap-6"
            >
              {NEWS.map((n) => (
                <motion.article key={n.title} variants={item}>
                  <Card className="group h-full overflow-hidden border-border/60 hover:border-primary/40 hover:shadow-warm-lg transition-all duration-300">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={n.image}
                        alt={n.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <Badge className="absolute top-3 left-3 bg-background/90 text-primary border border-primary/20 backdrop-blur">
                        {n.tag}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Calendar className="h-3.5 w-3.5" /> {n.date}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-foreground leading-snug">{n.title}</h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{n.excerpt}</p>
                      <a href="#news" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all">
                        Read more <ArrowRight className="h-4 w-4" />
                      </a>
                    </CardContent>
                  </Card>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section id="contact" className="py-24 lg:py-32 bg-muted/40">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={container}
                className="lg:col-span-2"
              >
                <motion.div variants={item}>
                  <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                    <Mail className="h-3 w-3 mr-1.5" /> Get in Touch
                  </Badge>
                </motion.div>
                <motion.h2 variants={item} className="font-display text-4xl lg:text-5xl font-semibold text-foreground text-balance">
                  Book an appointment today
                </motion.h2>
                <motion.p variants={item} className="mt-5 text-foreground/70 text-lg">
                  Share a few details and our front-desk will reach out within one working day to schedule your consultation. In an emergency, please call our hotline directly.
                </motion.p>

                <motion.div variants={item} className="mt-8 space-y-4">
                  <a href="tel:+919400905525" className="flex items-start gap-4 p-4 rounded-2xl bg-background border border-border hover:border-primary/30 transition-colors">
                    <div className="h-11 w-11 rounded-xl gradient-sage flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">Call us</div>
                      <div className="font-medium text-foreground">+91 94009 05525</div>
                      <div className="text-sm text-foreground/70">+91 83300 13225 · Emergency line</div>
                    </div>
                  </a>
                  <a href="mailto:info@thulasitheerthamayurveda.com" className="flex items-start gap-4 p-4 rounded-2xl bg-background border border-border hover:border-primary/30 transition-colors">
                    <div className="h-11 w-11 rounded-xl gradient-terra flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">Email us</div>
                      <div className="font-medium text-foreground break-all">info@thulasitheerthamayurveda.com</div>
                      <div className="text-sm text-foreground/70">We reply within one working day</div>
                    </div>
                  </a>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-background border border-border">
                    <div className="h-11 w-11 rounded-xl bg-accent text-accent-foreground flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">Visit us</div>
                      <div className="font-medium text-foreground">Pandalam, Kerala 689501</div>
                      <div className="text-sm text-foreground/70">Mon–Sat 9:30 AM – 5:30 PM · Sun 9:30 AM – 1:00 PM</div>
                    </div>
                  </div>
                </motion.div>

                <motion.a
                  variants={item}
                  href="#"
                  className="mt-6 inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#25d366] text-white shadow-warm hover:shadow-warm-lg transition-shadow"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span className="font-medium">Chat with us on WhatsApp</span>
                </motion.a>
              </motion.div>

              {/* Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-3"
              >
                <Card className="shadow-warm-lg border-border/60">
                  <CardContent className="p-7 lg:p-10">
                    <h3 className="font-display text-2xl font-semibold text-foreground mb-1">Request an appointment</h3>
                    <p className="text-sm text-muted-foreground mb-7">All fields marked * are required.</p>
                    <form className="space-y-5" onSubmit={handleAppointment}>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <Label htmlFor="name">Full name *</Label>
                          <Input id="name" required placeholder="Your name" className="h-11" />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input id="phone" required placeholder="+91 ..." className="h-11" />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" placeholder="you@example.com" className="h-11" />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="doctor">Preferred doctor</Label>
                          <Select>
                            <SelectTrigger id="doctor" className="h-11">
                              <SelectValue placeholder="Select a doctor" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="j">Dr. P. N. Jayasingh</SelectItem>
                              <SelectItem value="v">Dr. P. S. Venugopal</SelectItem>
                              <SelectItem value="s">Dr. Soumya R. Rajan</SelectItem>
                              <SelectItem value="ve">Dr. Veena Venugopal S.</SelectItem>
                              <SelectItem value="any">Any available doctor</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="treatment">Treatment of interest</Label>
                        <Select>
                          <SelectTrigger id="treatment" className="h-11">
                            <SelectValue placeholder="Select a treatment" />
                          </SelectTrigger>
                          <SelectContent>
                            {TREATMENTS.map((t) => (
                              <SelectItem key={t.title} value={t.title.toLowerCase().replace(/[^a-z]+/g, "-")}>
                                {t.title}
                              </SelectItem>
                            ))}
                            <SelectItem value="consultation">General consultation</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="message">Tell us briefly about your concern</Label>
                        <Textarea id="message" rows={4} placeholder="Symptoms, duration, prior treatments..." />
                      </div>
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full h-12 gradient-sage text-primary-foreground shadow-warm"
                      >
                        {appointmentSent ? (
                          <>Request received — we will call you shortly</>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" /> Send Appointment Request
                          </>
                        )}
                      </Button>
                      <p className="text-xs text-muted-foreground text-center">
                        By submitting, you agree to be contacted about your appointment. We respect your privacy.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-11 w-11 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Leaf className="h-5 w-5 text-accent" />
                </div>
                <div className="leading-tight">
                  <div className="font-display text-xl font-semibold">Thulasi Theertham</div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-primary-foreground/60">Ayurveda Hospital & Yoga Center</div>
                </div>
              </div>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                An integrated healthcare centre focused on holistic healing through the timeless knowledge of Ayurveda — keeping body, mind and soul in vibrant balance.
              </p>
              <div className="flex items-center gap-3 mt-5">
                <a href="#" aria-label="Facebook" className="h-9 w-9 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"><Facebook className="h-4 w-4" /></a>
                <a href="#" aria-label="Instagram" className="h-9 w-9 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"><Instagram className="h-4 w-4" /></a>
                <a href="#" aria-label="YouTube" className="h-9 w-9 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"><Youtube className="h-4 w-4" /></a>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold mb-4">Our Treatments</h3>
              <ul className="space-y-2.5 text-sm text-primary-foreground/70">
                {TREATMENTS.map((t) => (
                  <li key={t.title}>
                    <a href="#treatments" className="hover:text-accent transition-colors">{t.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2.5 text-sm text-primary-foreground/70">
                <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
                <li><a href="#doctors" className="hover:text-accent transition-colors">Our Doctors</a></li>
                <li><a href="#gallery" className="hover:text-accent transition-colors">Gallery</a></li>
                <li><a href="#testimonials" className="hover:text-accent transition-colors">Patient Stories</a></li>
                <li><a href="#news" className="hover:text-accent transition-colors">News & Events</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold mb-4">Get in Touch</h3>
              <ul className="space-y-3 text-sm text-primary-foreground/70">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <span>Pandalam, Kerala 689501, India</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <a href="mailto:info@thulasitheerthamayurveda.com" className="hover:text-accent break-all">info@thulasitheerthamayurveda.com</a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <div>
                    <a href="tel:+919400905525" className="block hover:text-accent">+91 94009 05525</a>
                    <a href="tel:+918330013225" className="block hover:text-accent">+91 83300 13225</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <div>
                    Mon–Sat: 9:30 AM – 5:30 PM<br />
                    Sun: 9:30 AM – 1:00 PM
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-primary-foreground/15 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/60">
            <p>© {new Date().getFullYear()} Thulasi Theertham Ayurveda Hospital & Yoga Center. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#" className="hover:text-accent">Privacy Policy</a>
              <a href="#" className="hover:text-accent">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="#"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 left-6 z-40 h-14 w-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-warm-lg hover:scale-110 transition-transform"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 origin-left gradient-sage z-[60]"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
