"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  BookOpen,
  Calendar,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
} from "lucide-react";

type SourceTable = "enrollments" | "contact_messages";
type LeadFilter = "all" | "academy" | "agency" | "general";

interface RawLead {
  id: string;
  first_name?: string;
  last_name?: string;
  name?: string;
  email: string;
  phone?: string | null;
  course?: string;
  subject?: string;
  message: string;
  status: string;
  created_at: string;
}

interface UnifiedLead extends RawLead {
  sourceTable: SourceTable;
  displayName: string;
  category: Exclude<LeadFilter, "all">;
}

function classifyLead(row: RawLead, sourceTable: SourceTable): Exclude<LeadFilter, "all"> {
  if (sourceTable === "enrollments" || Boolean(row.course)) {
    return "academy";
  }
  const subjectLower = (row.subject || "").toLowerCase();
  if (
    /enrollment|masterclass|web design training|seo training|academy|cohort/.test(
      subjectLower
    )
  ) {
    return "academy";
  }
  if (/proposal|audit|meta ads|web design|seo|agency/.test(subjectLower)) {
    return "agency";
  }
  return "general";
}

function formatWhatsAppUrl(phone?: string | null): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("0") && digits.length === 11) {
    digits = `234${digits.slice(1)}`;
  }
  return `https://wa.me/${digits}`;
}

export default function LeadsManager() {
  const [leads, setLeads] = useState<UnifiedLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);
  const [filter, setFilter] = useState<LeadFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;

    const loadLeads = async () => {
      const [enrollData, messageData] = await Promise.all([
        supabase
          .from("enrollments")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("contact_messages")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (!active) return;

      const merged: UnifiedLead[] = [
        ...((enrollData.data as RawLead[] | null) || []).map((row) => ({
          ...row,
          sourceTable: "enrollments" as const,
          displayName: row.first_name
            ? `${row.first_name} ${row.last_name || ""}`.trim()
            : row.name || "Applicant",
          category: classifyLead(row, "enrollments"),
        })),
        ...((messageData.data as RawLead[] | null) || []).map((row) => ({
          ...row,
          sourceTable: "contact_messages" as const,
          displayName: row.name || "Visitor",
          category: classifyLead(row, "contact_messages"),
        })),
      ].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      setLeads(merged);
      setLoading(false);
    };

    void loadLeads();
    return () => {
      active = false;
    };
  }, [refreshTick]);

  const updateStatus = async (
    sourceTable: SourceTable,
    id: string,
    newStatus: string
  ) => {
    await supabase.from(sourceTable).update({ status: newStatus }).eq("id", id);
    setLeads((prev) =>
      prev.map((item) =>
        item.id === id && item.sourceTable === sourceTable
          ? { ...item, status: newStatus }
          : item
      )
    );
  };

  const counts = useMemo(
    () => ({
      all: leads.length,
      academy: leads.filter((l) => l.category === "academy").length,
      agency: leads.filter((l) => l.category === "agency").length,
      general: leads.filter((l) => l.category === "general").length,
    }),
    [leads]
  );

  const visibleLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (filter !== "all" && lead.category !== filter) return false;
      if (!q) return true;
      const haystack = [
        lead.displayName,
        lead.email,
        lead.phone || "",
        lead.subject || "",
        lead.course || "",
        lead.message || "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [leads, filter, searchQuery]);

  const tabs: { key: LeadFilter; label: string; count: number }[] = [
    { key: "all", label: "All Leads", count: counts.all },
    { key: "academy", label: "Academy Enrollments", count: counts.academy },
    { key: "agency", label: "Agency Proposals & Audits", count: counts.agency },
    { key: "general", label: "General & Digest", count: counts.general },
  ];

  return (
    <div className="max-w-5xl">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">
            Unified Leads &amp; Bookings Inbox
          </h1>
          <p className="text-slate-600 text-sm">
            Review Academy enrollments, Meta/Web/SEO agency proposals, and
            scheduled call slots in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setRefreshTick((t) => t + 1);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 hover:border-[#4353FF] px-4 py-2.5 text-xs font-bold text-slate-700 hover:text-[#4353FF] transition-colors cursor-pointer self-start"
        >
          <RefreshCw size={14} />
          <span>Refresh Inbox</span>
        </button>
      </header>

      {/* Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                filter === tab.key
                  ? "bg-[#4353FF] text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-[#4353FF]"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, email, course..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs text-slate-900 focus:border-[#4353FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="p-12 text-center text-slate-500 bg-white rounded-3xl border border-slate-200">
            Loading unified leads...
          </div>
        ) : visibleLeads.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <Search className="text-slate-400" size={24} />
            </div>
            <h3 className="font-bold text-slate-900 mb-1">
              No matching leads yet
            </h3>
            <p className="text-slate-500 text-sm">
              When prospects submit enrollments, audits, or briefs, they appear
              here.
            </p>
          </div>
        ) : (
          visibleLeads.map((lead) => {
            const waUrl = formatWhatsAppUrl(lead.phone);
            return (
              <div
                key={`${lead.sourceTable}-${lead.id}`}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <h3 className="text-lg font-bold text-slate-900">
                      {lead.displayName}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4353FF] text-[10px] font-extrabold uppercase tracking-wider">
                      {lead.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                        lead.status === "pending" ||
                        lead.status === "unread" ||
                        lead.status === "new"
                          ? "bg-amber-100 text-amber-800"
                          : lead.status === "enrolled" ||
                              lead.status === "replied"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {lead.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-600 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Mail size={15} className="text-[#4353FF]" />
                      {lead.email}
                    </div>
                    {lead.phone && (
                      <div className="flex items-center gap-1.5">
                        <Phone size={15} className="text-[#4353FF]" />
                        {lead.phone}
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Calendar size={15} className="text-slate-400" />
                      {new Date(lead.created_at).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl text-slate-700 text-sm">
                    {lead.course && (
                      <div className="mb-2 font-semibold flex items-center gap-2">
                        <BookOpen size={15} className="text-[#4353FF]" />
                        <span>Interested in: {lead.course}</span>
                      </div>
                    )}
                    {lead.subject && (
                      <div className="mb-2 font-semibold border-b border-slate-200 pb-2">
                        {lead.subject}
                      </div>
                    )}
                    <p className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed">
                      {lead.message || "No message provided."}
                    </p>
                  </div>
                </div>

                <div className="w-full md:w-48 shrink-0 flex flex-col gap-2.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Update Status
                  </label>
                  <select
                    value={lead.status}
                    onChange={(e) =>
                      updateStatus(lead.sourceTable, lead.id, e.target.value)
                    }
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#4353FF] text-xs font-bold text-slate-700"
                  >
                    {lead.sourceTable === "enrollments" ? (
                      <>
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="enrolled">Enrolled</option>
                      </>
                    ) : (
                      <>
                        <option value="new">New</option>
                        <option value="unread">Unread</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                        <option value="enrolled">Enrolled / Closed</option>
                      </>
                    )}
                  </select>

                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B0F19] hover:bg-[#4353FF] text-white px-3 py-2.5 text-xs font-bold transition-colors"
                    >
                      <MessageCircle size={13} />
                      <span>Reply on WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
