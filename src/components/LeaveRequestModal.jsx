import React, { useState, useContext, useEffect } from "react";
import { HRContext } from "../context/HRContext";
import { X, Calendar, User, AlignLeft, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function LeaveRequestModal({ isOpen, onClose }) {
  const { employees, applyLeave } = useContext(HRContext);

  const activeEmployees = employees.filter(e => e.status !== "Suspended");

  // --- Form States ---
  const [employeeId, setEmployeeId] = useState("");
  const [leaveType, setLeaveType] = useState("Casual Leave");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [days, setDays] = useState(0);

  // Set default employee
  useEffect(() => {
    if (activeEmployees.length > 0) {
      setEmployeeId(activeEmployees[0].id);
    }
  }, [employees]);

  // Compute days dynamically in real-time
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end - start;
      if (diffTime >= 0) {
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        setDays(diffDays);
      } else {
        setDays(0);
      }
    } else {
      setDays(0);
    }
  }, [startDate, endDate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employeeId || !leaveType || !startDate || !endDate || !reason || days <= 0) return;

    applyLeave({
      employeeId,
      leaveType,
      startDate,
      endDate,
      days,
      reason
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
      />

      {/* Modal Dialog Card */}
      <motion.div 
        initial={{ scale: 0.95, y: 15, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 15, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-full max-w-md rounded-2xl glassmorphism border border-border shadow-2xl p-6 text-left"
      >
        {/* Header toolbar */}
        <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-5">
          <div>
            <h2 className="text-base font-black text-foreground">File Time-Off Application</h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">Submit a mock leave application for audit logs.</p>
          </div>
          
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg border border-border bg-card hover:bg-muted text-slate-400 hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Employee dropdown selector */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
              Select Applicant Member
            </label>
            <div className="relative">
              <select
                value={employeeId}
                required
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full pl-3 pr-8 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-bold text-foreground outline-none cursor-pointer focus:border-blue-500"
              >
                {activeEmployees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.fullName} ({emp.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Leave Type selection */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
              Leave Category Type
            </label>
            <select
              value={leaveType}
              onChange={(e) => setLeaveType(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-bold text-foreground outline-none cursor-pointer focus:border-blue-500"
            >
              <option value="Sick Leave">Sick Leave</option>
              <option value="Casual Leave">Casual Leave</option>
              <option value="Paid Leave">Paid Leave</option>
            </select>
          </div>

          {/* Start Date & End Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                From Date
              </label>
              <div className="relative group">
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                Until Date
              </label>
              <div className="relative group">
                <input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Dynamic Day counter notification badge */}
          {days > 0 && (
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-500 rounded-xl text-[10.5px] font-semibold flex items-center gap-2">
              <Info className="w-4 h-4 flex-shrink-0" />
              <span>Calculated Period duration: <strong className="font-extrabold">{days} {days === 1 ? "day" : "days"}</strong> off.</span>
            </div>
          )}

          {/* Reason details */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
              Reason Statement Details
            </label>
            <div className="relative group">
              <textarea
                required
                rows="3"
                placeholder="Details of urgent requirement..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-900/10 dark:bg-slate-900/40 border border-border hover:border-slate-500/30 focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all resize-none"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-5 border-t border-border/60 mt-5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-bold transition-all active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={days <= 0}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Application
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
