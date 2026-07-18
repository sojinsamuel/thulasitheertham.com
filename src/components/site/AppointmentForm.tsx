"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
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
import { TREATMENT_MENU } from "@/lib/site-content";

export function AppointmentForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <Card className="shadow-xl border-[#2f5d3a]/15">
      <CardContent className="p-6 sm:p-7 lg:p-10">
        <h3 className="font-[family-name:var(--font-serif-display)] text-xl sm:text-2xl font-semibold text-[#1f1810] mb-1">
          Book an Appointment Now
        </h3>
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
          <p className="text-xs text-[#6b5a3e] text-center">
            By submitting, you agree to our <a href="/legal" className="underline hover:text-[#2f5d3a]">Privacy Policy</a>.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
