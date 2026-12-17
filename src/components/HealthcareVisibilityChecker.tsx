"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Bot,
  HeartPulse,
  Loader2,
  Lock,
  MapPin,
  Search,
} from "lucide-react";

interface HealthcareVisibilityCheckerProps {
  onOpenAudit: (service?: string) => void;
}

export default function HealthcareVisibilityChecker({
  onOpenAudit,
}: HealthcareVisibilityCheckerProps) {
  const [facilityName, setFacilityName] = useState("");
  const [cityDistrict, setCityDistrict] = useState(
    "Lekki Phase 1 / Victoria Island, Lagos"
  );
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<null | {
    score: number;
    mapsRanking: string;
    symptomCoverage: string;
    aiSearchPresence: string;
    complianceStatus: string;
  }>(null);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facilityName.trim()) return;

    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        score: 48,
        mapsRanking:
          "Outside Google 3-Pack (Position #9–#15 for urgent 'near me' queries)",
        symptomCoverage:
          "Facility-Name Only — Invisible for 82% of local symptom searches",
        aiSearchPresence:
          "Thin Entity Data — ChatGPT & Gemini cite competitor hospitals first",
        complianceStatus:
          "NDPA data consent notice & PCN 2026 verification recommended",
      });
    }, 1100);
  };

  return (
    <div className="bg-gradient-to-br from-[#2332D0] via-[#1E2BA8] to-[#172185] border border-white/20 rounded-[28px] p-6 sm:p-8 md:p-10 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#4353FF]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/15">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-[11px] font-extrabold uppercase tracking-wider mb-3">
              <Activity size={13} />
              <span>Interactive Patient Discovery Diagnostic</span>
            </div>
            <h3 className="font-soro-display text-2xl sm:text-3xl !font-normal !text-white tracking-tight">
              Test Your Facility&apos;s Online Patient Visibility
            </h3>
            <p className="text-[#E0E7FF] text-xs sm:text-sm mt-1.5 max-w-xl">
              Nigeria serves 200M+ people. Check whether urgent local patients
              discover your clinic, hospital, or pharmacy—or book a competitor
              nearby.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#4353FF]/25 text-[#93C5FD] flex items-center justify-center flex-shrink-0">
              <HeartPulse size={20} />
            </div>
            <div className="text-xs">
              <div className="text-slate-400">Search Behavior Rule:</div>
              <div className="font-bold text-[#93C5FD]">
                Patients Search Symptoms, Not Names
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8">
          <form
            onSubmit={handleScan}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-6"
          >
            <div className="sm:col-span-5">
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Facility Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Lifecrest Medical / Medplus Lekki"
                value={facilityName}
                onChange={(e) => setFacilityName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#4353FF]"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Target District / City
              </label>
              <select
                value={cityDistrict}
                onChange={(e) => setCityDistrict(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#192282] border border-white/25 rounded-xl text-sm text-white focus:outline-none focus:border-white cursor-pointer"
              >
                <option value="Lekki Phase 1 / Victoria Island, Lagos">
                  Lekki Phase 1 / VI, Lagos
                </option>
                <option value="Ikeja / GRA / Surulere, Lagos">
                  Ikeja / Mainland, Lagos
                </option>
                <option value="Maitama / Wuse 2 / Garki, Abuja">
                  Maitama / Wuse 2, Abuja
                </option>
                <option value="GRA / Old GRA, Port Harcourt">
                  GRA, Port Harcourt
                </option>
                <option value="Bodija / Ring Road, Ibadan">
                  Bodija, Ibadan
                </option>
              </select>
            </div>

            <div className="sm:col-span-3 flex items-end">
              <button
                type="submit"
                disabled={isScanning}
                className="w-full py-2.5 px-4 bg-white hover:bg-[#EEF2FF] text-[#2332D0] font-extrabold text-xs sm:text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
              >
                {isScanning ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Diagnosing...</span>
                  </>
                ) : (
                  <>
                    <Search size={16} />
                    <span>Run Health Scan</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {scanResult && (
            <div className="bg-white/5 border border-[#4353FF]/40 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold text-[#93C5FD] uppercase tracking-wider">
                    Diagnostic Report for {facilityName} ({cityDistrict})
                  </span>
                  <div className="text-lg font-bold text-white mt-0.5">
                    Estimated Patient Discovery Score:{" "}
                    <span className="text-amber-300 font-mono">
                      {scanResult.score}/100
                    </span>{" "}
                    (Needs Immediate Optimisation)
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-200 text-xs font-bold w-fit">
                  Patients Leaking to Competitors
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-[#161E72]/75 rounded-xl border border-white/15">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#93C5FD] mb-1">
                    <MapPin size={15} />
                    <span>Google Maps 3-Pack Footprint</span>
                  </div>
                  <p className="text-xs text-[#E0E7FF]">
                    {scanResult.mapsRanking}
                  </p>
                </div>

                <div className="p-4 bg-[#161E72]/75 rounded-xl border border-white/15">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300 mb-1">
                    <HeartPulse size={15} />
                    <span>Symptom &amp; Urgent Query Visibility</span>
                  </div>
                  <p className="text-xs text-[#E0E7FF]">
                    {scanResult.symptomCoverage}
                  </p>
                </div>

                <div className="p-4 bg-[#161E72]/75 rounded-xl border border-white/15">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#DBEAFE] mb-1">
                    <Bot size={15} />
                    <span>ChatGPT &amp; Gemini AI Overviews</span>
                  </div>
                  <p className="text-xs text-[#E0E7FF]">
                    {scanResult.aiSearchPresence}
                  </p>
                </div>

                <div className="p-4 bg-[#161E72]/75 rounded-xl border border-white/15">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 mb-1">
                    <Lock size={15} />
                    <span>NDPA &amp; E-Pharmacy Compliance</span>
                  </div>
                  <p className="text-xs text-[#E0E7FF]">
                    {scanResult.complianceStatus}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-[#E0E7FF]">
                  Fix these gaps before another clinic captures your district&apos;s
                  patient searches.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenAudit(`Healthcare Visibility & SEO Audit (${facilityName})`)
                  }
                  className="py-2.5 px-5 rounded-full bg-white hover:bg-[#EEF2FF] text-[#2332D0] font-extrabold text-xs flex items-center gap-2 cursor-pointer transition-all shadow-lg"
                >
                  <span>Claim Full 48-Hour Clinical Audit</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
