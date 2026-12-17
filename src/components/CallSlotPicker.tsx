"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Calendar, Clock } from "lucide-react";

interface DayOption {
  key: string;
  label: string;
}

const TIME_SLOTS = [
  "10:00 AM WAT",
  "12:00 PM WAT",
  "2:30 PM WAT",
  "4:30 PM WAT",
];

const emptySubscribe = () => () => {};

function getUpcomingBusinessDays(count = 5): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  let safety = 0;

  while (days.length < count && safety < 21) {
    cursor.setDate(cursor.getDate() + 1);
    safety += 1;
    // Skip Sunday (0)
    if (cursor.getDay() === 0) continue;

    const label = cursor.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    days.push({
      key: cursor.toISOString().slice(0, 10),
      label,
    });
  }

  return days;
}

/**
 * Interactive preferred call date & WAT time slot selector for discovery & audit forms.
 */
export default function CallSlotPicker({
  onChange,
  label = "Preferred 30-Min Call Slot (WAT)",
}: {
  value?: string;
  onChange: (slot: string) => void;
  label?: string;
}) {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const days = useMemo(
    () => (isMounted ? getUpcomingBusinessDays(5) : []),
    [isMounted]
  );

  const [selectedDay, setSelectedDay] = useState<string>("Flexible");
  const [selectedTime, setSelectedTime] = useState<string>("12:00 PM WAT");

  const handleDaySelect = (dayLabel: string) => {
    setSelectedDay(dayLabel);
    if (dayLabel === "Flexible") {
      onChange("Flexible · Anytime Mon–Sat (WAT)");
    } else {
      onChange(`${dayLabel} · ${selectedTime}`);
    }
  };

  const handleTimeSelect = (timeLabel: string) => {
    setSelectedTime(timeLabel);
    if (selectedDay === "Flexible") {
      onChange(`Next Available · ${timeLabel}`);
    } else {
      onChange(`${selectedDay} · ${timeLabel}`);
    }
  };

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B0F19]">
          <Calendar size={13} className="text-[#4353FF]" />
          <span>{label}</span>
        </span>
        <span className="text-[11px] font-bold text-[#4353FF]">
          {selectedDay === "Flexible"
            ? "Anytime Mon–Sat"
            : `${selectedDay} · ${selectedTime}`}
        </span>
      </div>

      {/* Day Pills */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => handleDaySelect("Flexible")}
          className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
            selectedDay === "Flexible"
              ? "bg-[#4353FF] text-white shadow-2xs"
              : "bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#4353FF]"
          }`}
        >
          Flexible (Next Open)
        </button>
        {days.map((d) => {
          const active = selectedDay === d.label;
          return (
            <button
              key={d.key}
              type="button"
              onClick={() => handleDaySelect(d.label)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                active
                  ? "bg-[#4353FF] text-white shadow-2xs"
                  : "bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#4353FF]"
              }`}
            >
              {d.label}
            </button>
          );
        })}
      </div>

      {/* Time Window Pills */}
      {selectedDay !== "Flexible" && (
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E2E8F0]">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-[#64748B] mr-1">
            <Clock size={11} />
            <span>Time:</span>
          </span>
          {TIME_SLOTS.map((t) => {
            const active = selectedTime === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => handleTimeSelect(t)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#EEF2FF] border border-[#4353FF] text-[#4353FF]"
                    : "bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#4353FF]/50"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
