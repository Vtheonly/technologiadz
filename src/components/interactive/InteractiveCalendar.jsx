import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';

export const InteractiveCalendar = ({ t, isRtl, logAction }) => {
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDomain, setSelectedDomain] = useState('academic');
  const [reservationSaved, setReservationSaved] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const days = [
    { day: 15, label: isRtl ? "جوان 15" : "June 15", avail: true },
    { day: 16, label: isRtl ? "جوان 16" : "June 16", avail: true },
    { day: 17, label: isRtl ? "جوان 17" : "June 17", avail: false },
    { day: 18, label: isRtl ? "جوان 18" : "June 18", avail: true },
    { day: 19, label: isRtl ? "جوان 19" : "June 19", avail: true },
    { day: 20, label: isRtl ? "جوان 20" : "June 20", avail: false },
    { day: 21, label: isRtl ? "جوان 21" : "June 21", avail: true }
  ];

  const times = ['09:00 - 11:30', '11:30 - 14:00', '14:30 - 17:00', '17:00 - 19:30'];

  const commitSlotAllocation = () => {
    if (!selectedDay || !selectedSlot) return;
    const msg = `Calendar Allocation Saved: Day ${selectedDay}, Slot ${selectedSlot}, Domain: ${selectedDomain}`;
    logAction(msg);
    setReservationSaved(true);
  };

  const handleDragStart = (slot) => {
    setSelectedSlot(slot);
    setIsDragging(true);
    logAction(`Drag allocation sequence initialized for slot: ${slot}`);
  };

  const handleDrop = (day) => {
    if (!day.avail) {
      logAction(`[Warning] Attempted slot drag to blocked calendar node: Day ${day.day}`);
      return;
    }
    setSelectedDay(day.day);
    setIsDragging(false);
    logAction(`[Success] Slot dropped successfully to calendar node: Day ${day.day}`);
  };

  return (
    <GlassCard glowColor="purple" className="w-full">
      <div className="border-b border-slate-800/80 pb-4 mb-6">
        <h3 className="text-xl font-bold text-white mb-1">{t.calendarTitle}</h3>
        <p className="text-slate-400 text-xs">{t.calendarSub}</p>
      </div>

      {reservationSaved ? (
        <div className="text-center py-10 space-y-4 animate-fade-in-up">
          <div className="inline-flex p-3 rounded-full bg-teal-500/10 text-teal-400 border border-teal-400/30">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h4 className="text-white font-bold text-lg">{t.calendarSelected}</h4>
          <p className="text-slate-400 text-xs max-w-sm mx-auto font-mono">
            BLOCK {selectedDay} // TIME WINDOW {selectedSlot} // CONTEXT: {selectedDomain.toUpperCase()}
          </p>
          <Button variant="secondary" onClick={() => setReservationSaved(false)}>
            {isRtl ? "تعديل الحجز" : "Modify Allocation Parameters"}
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Domain Selector */}
          <div className="flex gap-2">
            {['academic', 'marketing', 'multimedia'].map((dom) => (
              <button
                key={dom}
                onClick={() => {
                  setSelectedDomain(dom);
                  logAction(`Calendar context domain mapped to: ${dom}`);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${
                  selectedDomain === dom 
                    ? 'bg-purple-500/20 border-purple-400 text-white shadow-soft-depth' 
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {dom.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Days Selection Matrix */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">
                {isRtl ? "اختر يوم الاستشارة أو اسحب الفترة إليه" : "01. Target Calendar Node (Drop Area)"}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {days.map((d) => (
                  <div
                    key={d.day}
                    onDragOver={(e) => {
                      e.preventDefault();
                      return false;
                    }}
                    onDrop={() => handleDrop(d)}
                    onClick={() => {
                      if (d.avail) {
                        setSelectedDay(d.day);
                        logAction(`Calendar node focused: Day ${d.day}`);
                      }
                    }}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      !d.avail 
                        ? 'bg-slate-950/40 border-slate-950 text-slate-700 cursor-not-allowed' 
                        : selectedDay === d.day 
                          ? 'bg-teal-500/20 border-teal-400 text-white font-bold' 
                          : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:border-slate-700 cursor-pointer'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{d.label}</span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {d.avail ? (isRtl ? "متاح" : "Vacant") : (isRtl ? "محجوز" : "Blocked")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Slots Matrix */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">
                {isRtl ? "الفترات الزمنية المتاحة (اسحب أو انقر)" : "02. Available Windows (Draggable)"}
              </span>
              <div className="flex flex-col gap-2">
                {times.map((slot) => (
                  <div
                    key={slot}
                    draggable
                    onDragStart={() => handleDragStart(slot)}
                    onClick={() => {
                      setSelectedSlot(slot);
                      logAction(`Time segment assigned: ${slot}`);
                    }}
                    className={`p-3 rounded-lg border transition-all cursor-grab active:cursor-grabbing text-xs text-center font-mono ${
                      selectedSlot === slot 
                        ? 'bg-gradient-to-r from-teal-400 to-blue-500 border-teal-400 text-[#030712] font-bold' 
                        : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {slot}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Button 
            variant="primary" 
            className="w-full" 
            disabled={!selectedDay || !selectedSlot}
            onClick={commitSlotAllocation}
          >
            {t.calendarCta}
          </Button>
        </div>
      )}
    </GlassCard>
  );
};
