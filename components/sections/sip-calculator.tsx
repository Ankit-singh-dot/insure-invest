"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { links } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";

type Mode = "sip" | "goal" | "lumpsum" | "health" | "cover";

const modes: { id: Mode; label: string }[] = [
  { id: "sip", label: "SIP Calculator" },
  { id: "goal", label: "Goal Planner" },
  { id: "lumpsum", label: "Lumpsum" },
  { id: "health", label: "Health Cover" },
  { id: "cover", label: "Life Cover" },
];

const validModes = new Set<string>(modes.map((m) => m.id));

function TabSync({ onSelect }: { onSelect: (m: Mode) => void }) {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  useEffect(() => {
    if (tab && validModes.has(tab)) {
      onSelect(tab as Mode);
    }
  }, [tab, onSelect]);

  return null;
}

function formatInr(amount: number) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function formatInrShort(amount: number) {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return formatInr(amount);
}

function NumberField({
  id,
  label,
  value,
  min,
  max,
  step,
  prefix,
  suffix,
  onChange,
  presets,
  formatPreset,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  onChange: (v: number) => void;
  presets?: number[];
  formatPreset?: (v: number) => string;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-[14px] font-medium text-ink">
          {label}
        </label>
        <div className="flex items-center rounded-[6px] border border-rule bg-paper px-3 py-1.5 focus-within:border-navy">
          {prefix && <span className="mr-1 text-[14px] text-muted">{prefix}</span>}
          <input
            id={id}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => {
              const raw = Number(e.target.value);
              if (Number.isNaN(raw)) return;
              onChange(Math.min(max, Math.max(0, raw)));
            }}
            className="w-24 bg-transparent text-right text-[15px] font-medium tabular-nums text-ink outline-none"
          />
          {suffix && <span className="ml-1.5 text-[13px] text-muted">{suffix}</span>}
        </div>
      </div>

      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, value))}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-navy-soft accent-navy"
      />

      {presets && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onChange(p)}
              className={cn(
                "rounded-[4px] border px-2.5 py-1 text-[12px] tabular-nums transition-colors",
                value === p
                  ? "border-navy bg-navy-soft/70 font-medium text-navy"
                  : "border-rule bg-paper text-muted hover:border-navy/40 hover:text-ink",
              )}
            >
              {formatPreset ? formatPreset(p) : p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function SipCalculator({
  className,
}: {
  className?: string;
}) {
  const [mode, setMode] = useState<Mode>("sip");

  // SIP inputs
  const [monthlySip, setMonthlySip] = useState(10000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(15);
  const [stepUp, setStepUp] = useState(0);

  // Goal planner inputs
  const [goalAmount, setGoalAmount] = useState(2500000);
  const [goalYears, setGoalYears] = useState(10);
  const [goalRate, setGoalRate] = useState(12);

  // Lumpsum inputs
  const [lumpsumAmount, setLumpsumAmount] = useState(500000);
  const [lumpsumYears, setLumpsumYears] = useState(10);
  const [lumpsumRate, setLumpsumRate] = useState(12);

  // Life cover inputs
  const [annualIncome, setAnnualIncome] = useState(1200000);
  const [existingCover, setExistingCover] = useState(1000000);
  const [liabilities, setLiabilities] = useState(1500000);

  // Health cover inputs
  const [familyMembers, setFamilyMembers] = useState(4);
  const [seniorParents, setSeniorParents] = useState(0);
  const [metroCity, setMetroCity] = useState(true);
  const [existingHealthCover, setExistingHealthCover] = useState(500000);

  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const sipResult = useMemo(() => {
    const r = sipRate / 100 / 12;
    let totalValue = 0;
    let totalInvested = 0;
    let currentMonthly = monthlySip;
    const series: { year: number; invested: number; value: number }[] = [];

    for (let y = 1; y <= Math.max(1, sipYears); y++) {
      for (let m = 0; m < 12; m++) {
        totalInvested += currentMonthly;
        totalValue = (totalValue + currentMonthly) * (1 + r);
      }
      series.push({
        year: y,
        invested: Math.round(totalInvested),
        value: Math.round(totalValue),
      });
      currentMonthly *= 1 + stepUp / 100;
    }

    const totalRounded = Math.round(totalValue);
    const investedRounded = Math.round(totalInvested);
    return {
      invested: investedRounded,
      gains: Math.max(0, totalRounded - investedRounded),
      total: totalRounded,
      series,
    };
  }, [monthlySip, sipRate, sipYears, stepUp]);

  const goalResult = useMemo(() => {
    const months = Math.max(1, goalYears) * 12;
    const r = goalRate / 100 / 12;
    const factor = r === 0 ? months : ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
    const requiredSip = Math.round(goalAmount / factor);
    const totalInvested = requiredSip * months;

    const series: { year: number; invested: number; value: number }[] = [];
    let accVal = 0;
    let accInv = 0;
    for (let y = 1; y <= Math.max(1, goalYears); y++) {
      for (let m = 0; m < 12; m++) {
        accInv += requiredSip;
        accVal = (accVal + requiredSip) * (1 + r);
      }
      series.push({
        year: y,
        invested: Math.round(accInv),
        value: Math.round(accVal),
      });
    }

    return {
      requiredSip,
      invested: totalInvested,
      gains: Math.max(0, goalAmount - totalInvested),
      total: goalAmount,
      series,
    };
  }, [goalAmount, goalYears, goalRate]);

  const lumpsumResult = useMemo(() => {
    const r = lumpsumRate / 100;
    const series: { year: number; invested: number; value: number }[] = [];
    for (let y = 1; y <= Math.max(1, lumpsumYears); y++) {
      series.push({
        year: y,
        invested: lumpsumAmount,
        value: Math.round(lumpsumAmount * Math.pow(1 + r, y)),
      });
    }
    const total = series[series.length - 1]?.value ?? lumpsumAmount;
    return {
      invested: lumpsumAmount,
      gains: Math.max(0, total - lumpsumAmount),
      total,
      series,
    };
  }, [lumpsumAmount, lumpsumYears, lumpsumRate]);

  const coverResult = useMemo(() => {
    const recommended = Math.round(annualIncome * 12 + liabilities);
    const gap = Math.max(0, recommended - existingCover);
    return {
      recommended,
      existing: existingCover,
      gap,
    };
  }, [annualIncome, existingCover, liabilities]);

  const healthResult = useMemo(() => {
    const baseNeed = metroCity ? 1000000 : 700000;
    const perMember = metroCity ? 250000 : 150000;
    const parentAdd = seniorParents * (metroCity ? 500000 : 300000);
    const rawTotal =
      baseNeed + Math.max(0, familyMembers - 1) * perMember + parentAdd;
    // Round up cleanly to nearest ₹5 Lakh
    const recommended = Math.ceil(rawTotal / 500000) * 500000;
    const superTopUpGap = Math.max(0, recommended - existingHealthCover);
    return {
      recommended,
      existing: existingHealthCover,
      superTopUpGap,
    };
  }, [familyMembers, seniorParents, metroCity, existingHealthCover]);

  // Sample up to 12 evenly spaced bars so the chart remains legible for 25-35 yr horizons
  const chartBars = useMemo(() => {
    const activeSeries =
      mode === "sip"
        ? sipResult.series
        : mode === "goal"
          ? goalResult.series
          : mode === "lumpsum"
            ? lumpsumResult.series
            : [];
    if (activeSeries.length <= 12) return activeSeries;
    const step = (activeSeries.length - 1) / 11;
    const picked: typeof activeSeries = [];
    for (let i = 0; i < 12; i++) {
      picked.push(activeSeries[Math.round(i * step)]);
    }
    return picked;
  }, [mode, sipResult.series, goalResult.series, lumpsumResult.series]);

  const maxChartValue = chartBars[chartBars.length - 1]?.value || 1;
  const activeBar =
    hoveredYear !== null
      ? chartBars.find((b) => b.year === hoveredYear) ?? chartBars[chartBars.length - 1]
      : chartBars[chartBars.length - 1];

  const whatsappSummary = useMemo(() => {
    if (mode === "sip") {
      return `Hello Insure and Invest, I tried your SIP calculator: ₹${monthlySip.toLocaleString("en-IN")}/month for ${sipYears} years${stepUp ? ` (${stepUp}% annual step-up)` : ""} at ${sipRate}% p.a. (est. ${formatInrShort(sipResult.total)}). I'd like help choosing the right plan.`;
    }
    if (mode === "goal") {
      return `Hello Insure and Invest, I'm planning a goal of ${formatInrShort(goalAmount)} in ${goalYears} years (est. SIP ${formatInr(goalResult.requiredSip)}/month). I'd like to discuss a personalized plan.`;
    }
    if (mode === "lumpsum") {
      return `Hello Insure and Invest, I'd like to explore investing ${formatInrShort(lumpsumAmount)} for ${lumpsumYears} years.`;
    }
    if (mode === "health") {
      return `Hello Insure and Invest, I checked our family's health insurance estimate (${familyMembers} members${seniorParents > 0 ? ` + ${seniorParents} senior parents` : ""}, suggested cover ${formatInrShort(healthResult.recommended)}, existing ${formatInrShort(healthResult.existing)}). I'd like to review health & super top-up plans.`;
    }
    return `Hello Insure and Invest, I checked my family's life cover estimate (recommended ${formatInrShort(coverResult.recommended)}, current ${formatInrShort(coverResult.existing)}). I'd like an insurance review.`;
  }, [
    mode,
    monthlySip,
    sipYears,
    stepUp,
    sipRate,
    sipResult.total,
    goalAmount,
    goalYears,
    goalResult.requiredSip,
    lumpsumAmount,
    lumpsumYears,
    familyMembers,
    seniorParents,
    healthResult.recommended,
    healthResult.existing,
    coverResult.recommended,
    coverResult.existing,
  ]);

  const summary =
    mode === "sip"
      ? sipResult
      : mode === "goal"
        ? goalResult
        : lumpsumResult;

  const investedRatio =
    mode === "health"
      ? healthResult.recommended > 0
        ? Math.min(
            100,
            Math.round((healthResult.existing / healthResult.recommended) * 100),
          )
        : 100
      : mode === "cover"
        ? coverResult.recommended > 0
          ? Math.min(100, Math.round((coverResult.existing / coverResult.recommended) * 100))
          : 100
        : summary.total > 0
          ? Math.min(100, Math.round((summary.invested / summary.total) * 100))
          : 100;

  return (
    <section
      id="calculator"
      className={cn("mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24", className)}
    >
      <Suspense fallback={null}>
        <TabSync onSelect={setMode} />
      </Suspense>
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <SectionLabel>Calculators</SectionLabel>
          <h2 className="serif mt-5 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
            Test your numbers,{" "}
            <span className="italic text-navy">before you commit.</span>
          </h2>
          <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-muted">
            Estimate how a monthly SIP grows, what a future goal requires, or how
            much protection your family needs.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Choose calculator"
          className="flex flex-wrap gap-2"
        >
          {modes.map((m) => (
            <button
              key={m.id}
              role="tab"
              type="button"
              aria-selected={mode === m.id}
              onClick={() => {
                setMode(m.id);
                setHoveredYear(null);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-[13.5px] font-medium transition-colors",
                mode === m.id
                  ? "border-navy bg-navy text-white"
                  : "border-rule bg-paper text-ink/80 hover:border-navy/40 hover:text-navy",
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[8px] border border-rule bg-card lg:grid-cols-12">
        {/* Controls panel */}
        <div className="space-y-7 border-b border-rule bg-paper p-6 md:p-9 lg:col-span-5 lg:border-b-0 lg:border-r">
          {mode === "sip" && (
            <>
              <NumberField
                id="sip-monthly"
                label="Monthly investment"
                value={monthlySip}
                min={500}
                max={200000}
                step={500}
                prefix="₹"
                onChange={setMonthlySip}
                presets={[5000, 10000, 25000, 50000]}
                formatPreset={(v) => `₹${v.toLocaleString("en-IN")}`}
              />
              <NumberField
                id="sip-rate"
                label="Expected return rate (p.a.)"
                value={sipRate}
                min={4}
                max={20}
                step={0.5}
                suffix="%"
                onChange={setSipRate}
                presets={[8, 10, 12, 15]}
                formatPreset={(v) => `${v}%`}
              />
              <NumberField
                id="sip-years"
                label="Time period"
                value={sipYears}
                min={1}
                max={35}
                step={1}
                suffix="Yrs"
                onChange={setSipYears}
                presets={[5, 10, 15, 25]}
                formatPreset={(v) => `${v} yrs`}
              />
              <div className="border-t border-rule pt-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[14px] font-medium text-ink">
                      Annual step-up
                    </p>
                    <p className="text-[12.5px] text-muted">
                      Increase your SIP each year as income grows
                    </p>
                  </div>
                  <span className="text-[13px] font-semibold tabular-nums text-navy">
                    {stepUp}% / yr
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[0, 5, 10, 15].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setStepUp(pct)}
                      className={cn(
                        "rounded-[4px] border px-3 py-1.5 text-[12.5px] transition-colors",
                        stepUp === pct
                          ? "border-navy bg-navy-soft/70 font-medium text-navy"
                          : "border-rule bg-paper text-muted hover:border-navy/40 hover:text-ink",
                      )}
                    >
                      {pct === 0 ? "No step-up" : `+${pct}% / yr`}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {mode === "goal" && (
            <>
              <NumberField
                id="goal-target"
                label="Target goal amount"
                value={goalAmount}
                min={100000}
                max={50000000}
                step={100000}
                prefix="₹"
                onChange={setGoalAmount}
                presets={[1000000, 2500000, 5000000, 10000000]}
                formatPreset={(v) => formatInrShort(v)}
              />
              <NumberField
                id="goal-years"
                label="Years to goal"
                value={goalYears}
                min={1}
                max={35}
                step={1}
                suffix="Yrs"
                onChange={setGoalYears}
                presets={[5, 10, 15, 20]}
                formatPreset={(v) => `${v} yrs`}
              />
              <NumberField
                id="goal-rate"
                label="Expected return rate (p.a.)"
                value={goalRate}
                min={4}
                max={20}
                step={0.5}
                suffix="%"
                onChange={setGoalRate}
                presets={[8, 10, 12, 14]}
                formatPreset={(v) => `${v}%`}
              />
            </>
          )}

          {mode === "lumpsum" && (
            <>
              <NumberField
                id="lump-amount"
                label="One-time investment"
                value={lumpsumAmount}
                min={10000}
                max={20000000}
                step={10000}
                prefix="₹"
                onChange={setLumpsumAmount}
                presets={[100000, 500000, 1000000, 2500000]}
                formatPreset={(v) => formatInrShort(v)}
              />
              <NumberField
                id="lump-rate"
                label="Expected return rate (p.a.)"
                value={lumpsumRate}
                min={4}
                max={20}
                step={0.5}
                suffix="%"
                onChange={setLumpsumRate}
                presets={[8, 10, 12, 15]}
                formatPreset={(v) => `${v}%`}
              />
              <NumberField
                id="lump-years"
                label="Time period"
                value={lumpsumYears}
                min={1}
                max={35}
                step={1}
                suffix="Yrs"
                onChange={setLumpsumYears}
                presets={[5, 10, 15, 20]}
                formatPreset={(v) => `${v} yrs`}
              />
            </>
          )}

          {mode === "health" && (
            <>
              <NumberField
                id="health-members"
                label="Family members to cover"
                value={familyMembers}
                min={1}
                max={6}
                step={1}
                onChange={setFamilyMembers}
                presets={[1, 2, 3, 4]}
                formatPreset={(v) => `${v} ${v === 1 ? "person" : "people"}`}
              />
              <NumberField
                id="health-parents"
                label="Senior parents (60+)"
                value={seniorParents}
                min={0}
                max={2}
                step={1}
                onChange={setSeniorParents}
                presets={[0, 1, 2]}
                formatPreset={(v) => (v === 0 ? "None" : `${v}`)}
              />
              <div className="space-y-2.5">
                <p className="text-[14px] font-medium text-ink">
                  City / hospital tier
                </p>
                <div className="flex gap-2">
                  {[
                    { label: "Metro / Tier-1", metro: true },
                    { label: "Tier-2 / Other", metro: false },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setMetroCity(opt.metro)}
                      className={cn(
                        "flex-1 rounded-[6px] border px-3 py-2 text-[13px] transition-colors",
                        metroCity === opt.metro
                          ? "border-navy bg-navy-soft/70 font-medium text-navy"
                          : "border-rule bg-paper text-muted hover:border-navy/40 hover:text-ink",
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <NumberField
                id="health-existing"
                label="Existing base health cover"
                value={existingHealthCover}
                min={0}
                max={5000000}
                step={100000}
                prefix="₹"
                onChange={setExistingHealthCover}
                presets={[0, 300000, 500000, 1000000]}
                formatPreset={(v) => (v === 0 ? "None" : formatInrShort(v))}
              />
            </>
          )}

          {mode === "cover" && (
            <>
              <NumberField
                id="cover-income"
                label="Annual family income"
                value={annualIncome}
                min={300000}
                max={20000000}
                step={100000}
                prefix="₹"
                onChange={setAnnualIncome}
                presets={[600000, 1200000, 2400000, 5000000]}
                formatPreset={(v) => formatInrShort(v)}
              />
              <NumberField
                id="cover-existing"
                label="Existing life cover"
                value={existingCover}
                min={0}
                max={50000000}
                step={100000}
                prefix="₹"
                onChange={setExistingCover}
                presets={[0, 1000000, 5000000, 10000000]}
                formatPreset={(v) => (v === 0 ? "None" : formatInrShort(v))}
              />
              <NumberField
                id="cover-liabilities"
                label="Loans & major family obligations"
                value={liabilities}
                min={0}
                max={30000000}
                step={100000}
                prefix="₹"
                onChange={setLiabilities}
                presets={[0, 1000000, 2500000, 5000000]}
                formatPreset={(v) => (v === 0 ? "None" : formatInrShort(v))}
              />
            </>
          )}
        </div>

        {/* Results & chart panel */}
        <div className="flex flex-col justify-between p-6 md:p-9 lg:col-span-7">
          {mode !== "cover" && mode !== "health" ? (
            <>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-6">
                  <div>
                    <p className="text-[13px] font-medium text-muted">
                      {mode === "goal"
                        ? `Required monthly SIP for ${goalYears} years`
                        : `Estimated value after ${mode === "sip" ? sipYears : lumpsumYears} years`}
                    </p>
                    <p className="serif mt-2 text-[clamp(2.2rem,4.5vw,3.4rem)] leading-none tracking-[-0.03em] tabular-nums text-ink">
                      {mode === "goal"
                        ? formatInr(goalResult.requiredSip)
                        : formatInr(summary.total)}
                      {mode === "goal" && (
                        <span className="ml-2 text-lg font-normal text-muted">/ mo</span>
                      )}
                    </p>
                    <p className="mt-1.5 text-[13.5px] text-navy">
                      {mode === "goal"
                        ? `To reach ${formatInrShort(goalAmount)} (${formatInr(goalAmount)})`
                        : `${formatInrShort(summary.total)}`}
                    </p>
                  </div>

                  <div className="flex gap-6 sm:gap-8">
                    <div>
                      <p className="flex items-center gap-2 text-[12.5px] font-medium text-muted">
                        <span className="size-2 rounded-full bg-navy" />
                        Invested
                      </p>
                      <p className="mt-1.5 text-lg font-medium tabular-nums text-ink">
                        {formatInrShort(summary.invested)}
                      </p>
                    </div>
                    <div>
                      <p className="flex items-center gap-2 text-[12.5px] font-medium text-muted">
                        <span className="size-2 rounded-full bg-leaf" />
                        Est. returns
                      </p>
                      <p className="mt-1.5 text-lg font-medium tabular-nums text-leaf">
                        +{formatInrShort(summary.gains)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Principal vs Gains bar */}
                <div className="mt-6">
                  <div className="flex h-2.5 overflow-hidden rounded-full bg-leaf">
                    <div
                      className="h-full bg-navy transition-all duration-300"
                      style={{ width: `${investedRatio}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[12px] text-muted">
                    <span>Principal ({investedRatio}%)</span>
                    <span>Wealth gained ({100 - investedRatio}%)</span>
                  </div>
                </div>

                {/* Year-by-year growth bars */}
                <div className="mt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                    <span className="font-medium text-ink">
                      Year {activeBar?.year ?? 1} milestone
                    </span>
                    {activeBar && (
                      <span className="tabular-nums text-muted">
                        Invested{" "}
                        <strong className="font-medium text-ink">
                          {formatInrShort(activeBar.invested)}
                        </strong>{" "}
                        · Total{" "}
                        <strong className="font-medium text-navy">
                          {formatInrShort(activeBar.value)}
                        </strong>
                      </span>
                    )}
                  </div>

                  <div
                    className="mt-4 flex h-40 items-end gap-1.5 border-b border-rule pb-2 sm:gap-2.5"
                    onMouseLeave={() => setHoveredYear(null)}
                  >
                    {chartBars.map((bar) => {
                      const totalH = Math.max(8, (bar.value / maxChartValue) * 100);
                      const invRatio = bar.value > 0 ? (bar.invested / bar.value) * 100 : 100;
                      const isActive = activeBar?.year === bar.year;
                      return (
                        <button
                          key={bar.year}
                          type="button"
                          onMouseEnter={() => setHoveredYear(bar.year)}
                          onFocus={() => setHoveredYear(bar.year)}
                          aria-label={`Year ${bar.year}: invested ${formatInrShort(bar.invested)}, total ${formatInrShort(bar.value)}`}
                          className="group flex h-full flex-1 flex-col items-center justify-end focus:outline-none"
                        >
                          <div
                            className={cn(
                              "flex w-full max-w-[34px] flex-col justify-end overflow-hidden rounded-t-[3px] transition-opacity",
                              isActive ? "opacity-100 ring-1 ring-navy/30" : "opacity-80 hover:opacity-100",
                            )}
                            style={{ height: `${totalH}%` }}
                          >
                            <div
                              className="w-full bg-leaf"
                              style={{ height: `${Math.max(0, 100 - invRatio)}%` }}
                            />
                            <div
                              className="w-full bg-navy"
                              style={{ height: `${invRatio}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2 flex justify-between text-[12px] tabular-nums text-muted">
                    <span>Yr {chartBars[0]?.year}</span>
                    <span>Yr {chartBars[Math.floor(chartBars.length / 2)]?.year}</span>
                    <span>Yr {chartBars[chartBars.length - 1]?.year}</span>
                  </div>
                </div>
              </div>
            </>
          ) : mode === "health" ? (
            <div className="space-y-6">
              <div className="border-b border-rule pb-6">
                <p className="text-[13px] font-medium text-muted">
                  Suggested total hospitalisation cover
                </p>
                <p className="serif mt-2 text-[clamp(2.2rem,4.5vw,3.4rem)] leading-none tracking-[-0.03em] tabular-nums text-ink">
                  {formatInr(healthResult.recommended)}
                </p>
                <p className="mt-1.5 text-[13.5px] text-navy">
                  {formatInrShort(healthResult.recommended)} family protection benchmark
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[6px] border border-rule bg-paper p-5">
                  <p className="text-[12.5px] font-medium text-muted">
                    Your existing base policy
                  </p>
                  <p className="serif mt-2 text-2xl tabular-nums text-ink">
                    {formatInrShort(healthResult.existing)}
                  </p>
                </div>
                <div className="rounded-[6px] border border-rule bg-paper p-5">
                  <p className="text-[12.5px] font-medium text-muted">
                    Suggested Super Top-Up
                  </p>
                  <p
                    className={cn(
                      "serif mt-2 text-2xl tabular-nums",
                      healthResult.superTopUpGap > 0 ? "text-navy" : "text-leaf",
                    )}
                  >
                    {healthResult.superTopUpGap > 0
                      ? formatInrShort(healthResult.superTopUpGap)
                      : "Adequate"}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex h-3 overflow-hidden rounded-full bg-navy-soft">
                  <div
                    className="h-full bg-navy transition-all duration-300"
                    style={{ width: `${investedRatio}%` }}
                  />
                </div>
                <p className="mt-2.5 text-[13px] text-muted">
                  Your current base policy covers {investedRatio}% of the
                  suggested medical buffer. Pairing your base cover with a{" "}
                  <strong>Super Top-Up policy</strong> keeps premiums low while
                  protecting your savings from major hospital bills.
                </p>
                <p className="mt-3 rounded-[6px] bg-paper px-3.5 py-2.5 text-[12px] leading-relaxed text-muted">
                  Formula: [Base ({metroCity ? "₹10 L Metro" : "₹7 L Tier-2"}) + Extra Members ({metroCity ? "₹2.5 L" : "₹1.5 L"} each) + Senior Parents ({metroCity ? "₹5 L" : "₹3 L"} each)] rounded up to ₹5 L − Existing Cover
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="border-b border-rule pb-6">
                <p className="text-[13px] font-medium text-muted">
                  Suggested life cover (12× income + obligations)
                </p>
                <p className="serif mt-2 text-[clamp(2.2rem,4.5vw,3.4rem)] leading-none tracking-[-0.03em] tabular-nums text-ink">
                  {formatInr(coverResult.recommended)}
                </p>
                <p className="mt-1.5 text-[13.5px] text-navy">
                  {formatInrShort(coverResult.recommended)}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[6px] border border-rule bg-paper p-5">
                  <p className="text-[12.5px] font-medium text-muted">
                    Your existing cover
                  </p>
                  <p className="serif mt-2 text-2xl tabular-nums text-ink">
                    {formatInrShort(coverResult.existing)}
                  </p>
                </div>
                <div className="rounded-[6px] border border-rule bg-paper p-5">
                  <p className="text-[12.5px] font-medium text-muted">
                    Protection gap to review
                  </p>
                  <p
                    className={cn(
                      "serif mt-2 text-2xl tabular-nums",
                      coverResult.gap > 0 ? "text-navy" : "text-leaf",
                    )}
                  >
                    {coverResult.gap > 0 ? formatInrShort(coverResult.gap) : "Covered"}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex h-3 overflow-hidden rounded-full bg-navy-soft">
                  <div
                    className="h-full bg-navy transition-all duration-300"
                    style={{ width: `${investedRatio}%` }}
                  />
                </div>
                <p className="mt-2.5 text-[13px] text-muted">
                  Your current policies cover {investedRatio}% of the illustrative
                  12× income benchmark. Consider pairing term life cover with a
                  health super top-up policy.
                </p>
                <p className="mt-3 rounded-[6px] bg-paper px-3.5 py-2.5 text-[12px] leading-relaxed text-muted">
                  Formula: (12 × Annual Income) + Loans &amp; Liabilities − Existing Life Cover
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center">
            <p className="max-w-sm text-[12px] leading-relaxed text-muted">
              Illustrative figures only. Mutual fund returns are subject to market
              risks and are not guaranteed.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`${links.whatsapp}?text=${encodeURIComponent(whatsappSummary)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-[14px] font-medium text-white transition-colors hover:bg-blue-bright"
              >
                Discuss on WhatsApp
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <ButtonLink href="/contact" variant="outline" size="md">
                Free review
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
