"use client";

import { useState } from "react";
import { Send, CheckCircle2, MapPin, Navigation } from "lucide-react";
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
import { TREATMENT_MENU, CONTACT } from "@/lib/site-content";

type GeoInfo = {
  status: "loading" | "local" | "national" | "international" | "unknown";
  city?: string;
  region?: string;
  country?: string;
  distanceKm?: number;
  travelHint: string;
  headline: string;
  subline: string;
};

// Pandalam, Kerala coordinates (where Thulasi Theertham is located)
const HOSPITAL_LAT = 9.2642;
const HOSPITAL_LNG = 76.6816;

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function buildGeoInfo(g: GeolocationPosition | null, denied: boolean): GeoInfo {
  // Default fallback (no geo data)
  const fallback: GeoInfo = {
    status: "unknown",
    travelHint: "Located in Pandalam, Kerala, the educational and cultural capital of Central Travancore.",
    headline: "Begin your healing, today",
    subline: "Share a few details and our front desk will reach out within one working day to schedule your consultation. Your first conversation is with a physician, never a salesperson.",
  };

  if (denied || !g) {
    return fallback;
  }

  const km = haversineKm(g.coords.latitude, g.coords.longitude, HOSPITAL_LAT, HOSPITAL_LNG);
  const roundedKm = Math.round(km);

  if (km <= 30) {
    return {
      status: "local",
      distanceKm: roundedKm,
      travelHint: `You are about ${roundedKm} km from our hospital in Pandalam. Same-day appointments are usually available for local patients.`,
      headline: "You are close by. Let's begin.",
      subline: "Walk-in consultations are welcome at our Pandalam hospital, though a prior appointment helps us serve you faster. Share your details and we will find the earliest slot today.",
    };
  }

  if (km <= 400) {
    // Within Kerala / South India
    return {
      status: "national",
      distanceKm: roundedKm,
      travelHint: `About ${roundedKm} km from Pandalam, Kerala. A short train or flight to Chengannur (10 km away) or Thiruvalla brings you to us.`,
      headline: "Healing, a short journey away",
      subline: "Many of our patients travel from across Kerala and South India for treatment. We can help you plan your visit, including nearby stay options and pickup from Chengannur railway station.",
    };
  }

  // International or far domestic
  return {
    status: "international",
    distanceKm: roundedKm,
    travelHint: `You are about ${roundedKm} km away from Pandalam. The nearest airport is Trivandrum International (TRV, 115 km) or Cochin International (COK, 90 km).`,
    headline: "Patients travel to us from across the world",
    subline: "Whether you are flying in from another Indian city or from abroad, we can help you plan a treatment stay. Share your details and our team will assist with travel, accommodation and a phased treatment schedule.",
  };
}

const DEFAULT_GEO: GeoInfo = {
  status: "loading",
  travelHint: "Located in Pandalam, Kerala, the educational and cultural capital of Central Travancore.",
  headline: "Begin your healing, today",
  subline: "Share a few details and our front desk will reach out within one working day to schedule your consultation. Your first conversation is with a physician, never a salesperson.",
};

export function AppointmentForm() {
  const [sent, setSent] = useState(false);
  const [geo, setGeo] = useState<GeoInfo>(DEFAULT_GEO);
  // Lazy initial state: check geolocation support on first render (no effect needed).
  const [showGeoPrompt, setShowGeoPrompt] = useState(() =>
    typeof navigator !== "undefined" && "geolocation" in navigator
  );

  function requestLocation() {
    setShowGeoPrompt(false);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo(buildGeoInfo(pos, false));
      },
      () => {
        setGeo(buildGeoInfo(null, true));
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <Card className="shadow-xl border-[#2f5d3a]/15">
      <CardContent className="p-6 sm:p-7 lg:p-10">
        {/* Dynamic headline based on user location */}
        <h3 className="font-[family-name:var(--font-serif-display)] text-2xl sm:text-3xl font-semibold text-[#1f1810] mb-2">
          {geo.headline}
        </h3>
        <p className="text-sm sm:text-base text-[#3a2e1f]/70 leading-relaxed mb-5">
          {geo.subline}
        </p>

        {/* Travel hint / geo info banner */}
        {geo.status !== "loading" && (
          <div className="mb-5 p-3 sm:p-4 rounded-xl bg-[#2f5d3a]/5 border border-[#2f5d3a]/15 flex items-start gap-3">
            <Navigation className="h-4 w-4 text-[#2f5d3a] shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs sm:text-sm text-[#3a2e1f]/80 leading-relaxed">{geo.travelHint}</p>
            </div>
          </div>
        )}

        {/* "Use my location" prompt (shown once on load, optional) */}
        {showGeoPrompt && (
          <button
            type="button"
            onClick={requestLocation}
            className="mb-5 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#2f5d3a]/30 text-sm text-[#2f5d3a] hover:bg-[#2f5d3a]/5 transition-colors"
          >
            <MapPin className="h-4 w-4" /> Personalise this for my location
          </button>
        )}

        {/* Show city if known */}
        {geo.city && (
          <div className="mb-5 flex items-center gap-2 text-xs text-[#6b5a3e]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Detected location: {geo.city}{geo.region ? `, ${geo.region}` : ""}{geo.country ? `, ${geo.country}` : ""}</span>
          </div>
        )}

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
          <p className="text-xs text-[#6b5a3e] text-center">
            By submitting, you agree to our <a href="/legal" className="underline hover:text-[#2f5d3a]">Privacy Policy</a>.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
