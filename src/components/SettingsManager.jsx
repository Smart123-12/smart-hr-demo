import React, { useState, useContext } from "react";
import { HRContext } from "../context/HRContext";
import { Settings, Building2, Clock, CalendarDays, Key, Save, HelpCircle } from "lucide-react";

export default function SettingsManager() {
  const { addToast } = useContext(HRContext);

  // --- Form States (Mock Company Configurations) ---
  const [companyName, setCompanyName] = useState("SmartHR Corporate Ltd.");
  const [supportEmail, setSupportEmail] = useState("ops@smarthr.demo");
  const [currency, setCurrency] = useState("INR (₹)");
  const [timezone, setTimezone] = useState("GMT+5:30 (IST)");
  
  const [shiftStart, setShiftStart] = useState("09:00 AM");
  const [shiftEnd, setShiftEnd] = useState("06:00 PM");
  const [bufferTime, setBufferTime] = useState("15");

  const [sickQuota, setSickQuota] = useState("12");
  const [casualQuota, setCasualQuota] = useState("15");
  const [paidQuota, setPaidQuota] = useState("20");

  const handleSaveSettings = (e) => {
    e.preventDefault();
    // Simulate savings animation
    addToast("Global HR configuration updated successfully!", "success");
  };

  return (
    <div className="space-y-6 page-transition">
      {/* Title Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-foreground tracking-tight">System Settings</h1>
        <p className="text-xs text-muted-foreground mt-0.5">Customize global company policies, shifts, and quotas.</p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        
        {/* Main Settings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Company Profile Info */}
          <div className="glassmorphism-card p-6 border border-border/80 text-left space-y-5">
            <h3 className="font-bold text-sm text-foreground flex items-center gap-2 pb-3 border-b border-border/60">
              <Building2 className="w-4.5 h-4.5 text-blue-500" />
              Company Profile
            </h3>

            <div className="space-y-4">
              {/* Company Name */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                  Registered Entity Name
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-semibold text-foreground outline-none focus:border-blue-500"
                />
              </div>

              {/* Support Email */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                  Administrative Contact Email
                </label>
                <input
                  type="email"
                  required
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-semibold text-foreground outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Currency */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                    Payroll Currency
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-3 py-2 bg-card border border-border rounded-xl text-xs font-bold text-foreground outline-none cursor-pointer focus:border-blue-500"
                  >
                    <option value="INR (₹)">INR (₹)</option>
                    <option value="USD ($)">USD ($)</option>
                    <option value="EUR (€)">EUR (€)</option>
                    <option value="GBP (£)">GBP (£)</option>
                  </select>
                </div>

                {/* Timezone */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                    Standard Timezone
                  </label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full px-3 py-2 bg-card border border-border rounded-xl text-xs font-bold text-foreground outline-none cursor-pointer focus:border-blue-500"
                  >
                    <option value="GMT+5:30 (IST)">GMT+5:30 (IST)</option>
                    <option value="GMT+0:00 (UTC)">GMT+0:00 (UTC)</option>
                    <option value="GMT-5:00 (EST)">GMT-5:00 (EST)</option>
                    <option value="GMT+8:00 (SGT)">GMT+8:00 (SGT)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Shift Settings */}
          <div className="glassmorphism-card p-6 border border-border/80 text-left space-y-5">
            <h3 className="font-bold text-sm text-foreground flex items-center gap-2 pb-3 border-b border-border/60">
              <Clock className="w-4.5 h-4.5 text-indigo-500" />
              Operational Shift Schedule
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Shift Start */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                    Standard Clock-In
                  </label>
                  <input
                    type="text"
                    required
                    value={shiftStart}
                    onChange={(e) => setShiftStart(e.target.value)}
                    placeholder="09:00 AM"
                    className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-semibold text-foreground outline-none focus:border-blue-500"
                  />
                </div>

                {/* Shift End */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                    Standard Clock-Out
                  </label>
                  <input
                    type="text"
                    required
                    value={shiftEnd}
                    onChange={(e) => setShiftEnd(e.target.value)}
                    placeholder="06:00 PM"
                    className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-semibold text-foreground outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Grace Period Buffer */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5 flex items-center gap-1">
                  Late Check-In Grace buffer
                  <HelpCircle className="w-3 h-3 text-slate-500" title="Minutes allowed post clock-in shift start before logging late" />
                </label>
                <div className="relative group">
                  <input
                    type="number"
                    required
                    value={bufferTime}
                    onChange={(e) => setBufferTime(e.target.value)}
                    className="w-full pl-3 pr-12 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-semibold text-foreground outline-none focus:border-blue-500"
                  />
                  <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[10.5px] font-bold text-slate-500">
                    mins
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Leave Policy Limits */}
          <div className="glassmorphism-card p-6 border border-border/80 text-left space-y-5">
            <h3 className="font-bold text-sm text-foreground flex items-center gap-2 pb-3 border-b border-border/60">
              <CalendarDays className="w-4.5 h-4.5 text-cyan-500" />
              Annual Leave Policy Quotas
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {/* Sick leave */}
                <div>
                  <label className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                    Sick Quota
                  </label>
                  <input
                    type="number"
                    required
                    value={sickQuota}
                    onChange={(e) => setSickQuota(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-semibold text-foreground outline-none focus:border-blue-500"
                  />
                </div>

                {/* Casual leave */}
                <div>
                  <label className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                    Casual Quota
                  </label>
                  <input
                    type="number"
                    required
                    value={casualQuota}
                    onChange={(e) => setCasualQuota(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-semibold text-foreground outline-none focus:border-blue-500"
                  />
                </div>

                {/* Paid leave */}
                <div>
                  <label className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                    Paid Quota
                  </label>
                  <input
                    type="number"
                    required
                    value={paidQuota}
                    onChange={(e) => setPaidQuota(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-semibold text-foreground outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Access Keys info */}
          <div className="glassmorphism-card p-6 border border-border/80 text-left space-y-4 bg-gradient-to-br from-indigo-500/5 via-blue-500/5 to-cyan-500/5 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-sm text-foreground flex items-center gap-2 pb-3 border-b border-border/60">
                <Key className="w-4.5 h-4.5 text-blue-500" />
                Console Access Key Information
              </h3>
              
              <div className="py-2.5 space-y-2 text-xs font-medium text-slate-500 leading-snug">
                <p>You are logged in under high security admin key <code className="font-mono text-foreground bg-muted px-1.5 py-0.5 rounded border">ADM-OUT-002</code>.</p>
                <p>This console connects to frontend mockup caches. To purge state cache completely, clear local storage keys starting with <code className="font-mono text-[10.5px] text-foreground bg-muted px-1.5 py-0.5 rounded border">smarthr_</code>.</p>
              </div>
            </div>

            {/* Google-like indicators */}
            <div className="flex items-center gap-1.5 text-[9px] text-slate-500 uppercase tracking-widest font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span>Session Authenticated</span>
            </div>
          </div>

        </div>

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 active:scale-95 select-none"
          >
            <Save className="w-4 h-4" />
            Save Configuration
          </button>
        </div>

      </form>
    </div>
  );
}
