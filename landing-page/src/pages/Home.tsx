import { useState, useMemo } from "react";
import DotGrid from "../components/DotGrid";
import Footer from "../components/Footer";

const TOTAL_WEEKS = 80 * 52;

function getWeeksLived(birthYear: number): number {
  const now = new Date();
  const birthDate = new Date(birthYear, 0, 1);
  const diff = now.getTime() - birthDate.getTime();
  return Math.max(0, Math.min(TOTAL_WEEKS, Math.floor(diff / (7 * 24 * 60 * 60 * 1000))));
}

export default function Home() {
  const [birthYear, setBirthYear] = useState("");
  const defaultWeeksLived = getWeeksLived(1996);

  const weeksLived = useMemo(() => {
    const y = parseInt(birthYear);
    if (!y || y < 1900 || y > new Date().getFullYear()) return defaultWeeksLived;
    return getWeeksLived(y);
  }, [birthYear, defaultWeeksLived]);

  const weeksRemaining = Math.max(0, TOTAL_WEEKS - weeksLived);
  const percentLived = ((weeksLived / TOTAL_WEEKS) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6">
        <h1 className="text-[28px] sm:text-[36px] font-light tracking-[4px] lowercase text-text-primary mb-3">
          memento mori
        </h1>
        <p className="text-[14px] sm:text-[16px] tracking-[2px] text-text-dim mb-10">
          your life in weeks.
        </p>
        <p className="max-w-md text-center text-[14px] leading-relaxed text-text-muted mb-12">
          A single, quiet grid — one dot for every week of an 80-year life.
          The weeks you've lived glow. The rest wait.
        </p>
        <a
          href="https://apps.apple.com/app/mori"
          target="_blank"
          rel="noopener noreferrer"
          className="opacity-80 hover:opacity-100 transition-opacity"
        >
          <img
            src="/app-store-badge.svg"
            alt="Download on the App Store"
            className="h-10"
          />
        </a>
      </section>

      {/* Interactive grid */}
      <section className="flex flex-col items-center px-6 pb-24">
        <p className="text-[11px] tracking-[2px] text-text-dim mb-6 uppercase">
          enter your birth year
        </p>
        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="YYYY"
          value={birthYear}
          onChange={(e) => setBirthYear(e.target.value.replace(/\D/g, ""))}
          className="w-20 h-12 bg-transparent border border-border rounded-lg text-center text-text-primary text-lg tabular-nums focus:outline-none focus:border-text-dim mb-8 placeholder:text-text-faint"
        />
        <div className="flex items-center gap-4 mb-2">
          <span className="text-[13px] tracking-wider text-text-muted">
            {weeksLived.toLocaleString()} weeks lived
          </span>
          <span className="text-[13px] tracking-wider text-text-faint">
            / {weeksRemaining.toLocaleString()} remaining
          </span>
        </div>
        <p className="text-[11px] text-text-dim tabular-nums mb-8">
          {percentLived}%
        </p>
        <DotGrid weeksLived={weeksLived} />
        <div className="flex items-center gap-5 mt-5">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-dot-lived" />
            <span className="text-[11px] tracking-wider text-text-dim">lived</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-dot-remaining" />
            <span className="text-[11px] tracking-wider text-text-dim">remaining</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
