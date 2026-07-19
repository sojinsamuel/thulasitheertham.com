"use client";

import { useState, useEffect } from "react";

type Status = "open" | "closed" | "loading";

// Hospital opening hours in IST (Asia/Kolkata, UTC+5:30)
// Mon-Sat: 9:30 AM to 5:30 PM
// Sun: 9:30 AM to 1:00 PM
const HOURS = {
  weekday: { open: 9 * 60 + 30, close: 17 * 60 + 30 }, // 9:30 - 17:30 in minutes
  sunday: { open: 9 * 60 + 30, close: 13 * 60 },       // 9:30 - 13:00 in minutes
};

function getISTParts(now: Date) {
  // Convert to IST (UTC+5:30) regardless of user's timezone
  const istMs = now.getTime() + (5 * 60 + 30) * 60 * 1000 - now.getTimezoneOffset() * 60 * 1000;
  const ist = new Date(istMs);
  return {
    day: ist.getUTCDay(), // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    minutes: ist.getUTCHours() * 60 + ist.getUTCMinutes(),
  };
}

function getStatus(now: Date): { status: Status; label: string; sublabel: string } {
  const { day, minutes } = getISTParts(now);
  const isSunday = day === 0;
  const todayHours = isSunday ? HOURS.sunday : HOURS.weekday;

  if (minutes >= todayHours.open && minutes < todayHours.close) {
    // Currently open
    const closeHour = Math.floor(todayHours.close / 60);
    const closeMin = todayHours.close % 60;
    const closePeriod = closeHour >= 12 ? "PM" : "AM";
    const closeDisplay = `${closeHour > 12 ? closeHour - 12 : closeHour}:${closeMin.toString().padStart(2, "0")} ${closePeriod}`;
    return {
      status: "open",
      label: "Open now",
      sublabel: `Closes at ${closeDisplay} IST`,
    };
  }

  // Closed - find next opening time
  let nextDay = day;
  let daysToAdd = 0;
  let nextOpen: { hour: number; min: number; dayLabel: string } | null = null;

  for (let i = 0; i < 7; i++) {
    const checkDay = (day + i) % 7;
    const checkIsSunday = checkDay === 0;
    const checkHours = checkIsSunday ? HOURS.sunday : HOURS.weekday;

    if (i === 0 && minutes < checkHours.open) {
      // Later today
      nextOpen = {
        hour: Math.floor(checkHours.open / 60),
        min: checkHours.open % 60,
        dayLabel: "today",
      };
      break;
    } else if (i > 0) {
      nextOpen = {
        hour: Math.floor(checkHours.open / 60),
        min: checkHours.open % 60,
        dayLabel: checkIsSunday ? "Sunday" : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][checkDay - 1],
      };
      break;
    }
  }

  if (nextOpen) {
    const openPeriod = nextOpen.hour >= 12 ? "PM" : "AM";
    const openDisplay = `${nextOpen.hour > 12 ? nextOpen.hour - 12 : nextOpen.hour}:${nextOpen.min.toString().padStart(2, "0")} ${openPeriod}`;
    return {
      status: "closed",
      label: "Closed now",
      sublabel: `Opens ${nextOpen.dayLabel} at ${openDisplay} IST`,
    };
  }

  return { status: "closed", label: "Closed now", sublabel: "Mon to Sat 9:30 AM to 5:30 PM IST" };
}

export function OpenStatus() {
  // Default state for SSR (avoid hydration mismatch) - use a neutral label
  const [info, setInfo] = useState<{ status: Status; label: string; sublabel: string }>({
    status: "loading",
    label: "Open today",
    sublabel: "Mon to Sat 9:30 AM to 5:30 PM, Sun 9:30 AM to 1:00 PM",
  });

  useEffect(() => {
    const update = () => setInfo(getStatus(new Date()));
    update();
    // Update every minute
    const interval = setInterval(update, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const isOpen = info.status === "open";

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          {isOpen && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4a93a] opacity-75"></span>
          )}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${isOpen ? "bg-[#d4a93a]" : "bg-white/40"}`}></span>
        </span>
        <span className="text-xs font-medium uppercase tracking-wider">{info.label}</span>
      </div>
      <span className="text-[11px] sm:text-xs text-white/80 tabular-nums lining-nums text-right">{info.sublabel}</span>
    </div>
  );
}
