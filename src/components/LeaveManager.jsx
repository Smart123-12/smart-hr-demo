import React, { useContext, useState } from "react";
import { HRContext } from "../context/HRContext";
import { Plus, Check, X, FileText, Inbox, Clock, Calendar, AlertCircle } from "lucide-react";
import LeaveRequestModal from "./LeaveRequestModal";
import { motion, AnimatePresence } from "framer-motion";

export default function LeaveManager() {
  const { leaveRequests, updateLeaveStatus } = useContext(HRContext);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const getStatusBadge = (status) => {
    switch (status) {
      case "Approved":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/25";
      case "Rejected":
        return "bg-rose-500/10 text-rose-500 border-rose-500/25";
      case "Pending":
      default:
        return "bg-amber-500/10 text-amber-500 border-amber-500/25 animate-pulse";
    }
  };

  const pendingCount = leaveRequests.filter((l) => l.status === "Pending").length;
  const approvedCount = leaveRequests.filter((l) => l.status === "Approved").length;
  const rejectedCount = leaveRequests.filter((l) => l.status === "Rejected").length;

  return (
    <div className="space-y-6 page-transition">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-foreground tracking-tight">Leave Management</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Approve, reject, or request employee time-off files.</p>
        </div>

        <button
          onClick={() => setIsApplyModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/15 select-none"
        >
          <Plus className="w-4.5 h-4.5" />
          Apply Time-Off
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-4.5 rounded-2xl glassmorphism border border-border/80 flex items-center justify-between bg-gradient-to-br from-amber-500/10 to-orange-500/5">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Awaiting Decision</span>
            <h3 className="text-2xl font-black text-foreground">{pendingCount}</h3>
          </div>
          <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4.5 rounded-2xl glassmorphism border border-border/80 flex items-center justify-between bg-gradient-to-br from-emerald-500/10 to-teal-500/5">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Approved Requests</span>
            <h3 className="text-2xl font-black text-foreground">{approvedCount}</h3>
          </div>
          <div className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded-xl">
            <Check className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4.5 rounded-2xl glassmorphism border border-border/80 flex items-center justify-between bg-gradient-to-br from-rose-500/10 to-red-500/5">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Rejected Requests</span>
            <h3 className="text-2xl font-black text-foreground">{rejectedCount}</h3>
          </div>
          <div className="p-2.5 bg-rose-500/10 text-rose-500 rounded-xl">
            <X className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Request History Table */}
      <div className="glassmorphism-card border border-border/80 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          {leaveRequests.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-xs font-bold uppercase tracking-wider text-muted-foreground select-none">
                  <th className="py-4.5 px-6">Applicant</th>
                  <th className="py-4.5 px-6">Leave Category</th>
                  <th className="py-4.5 px-6">Duration Range</th>
                  <th className="py-4.5 px-6">Total Period</th>
                  <th className="py-4.5 px-6">Reason Statement</th>
                  <th className="py-4.5 px-6">Applied Date</th>
                  <th className="py-4.5 px-6">Status</th>
                  <th className="py-4.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-xs">
                {leaveRequests.map((req) => (
                  <tr 
                    key={req.id} 
                    className="hover:bg-muted/10 transition-colors group"
                  >
                    {/* Applicant Profile */}
                    <td className="py-4.5 px-6">
                      <div className="min-w-0">
                        <p className="font-bold text-foreground text-sm truncate">
                          {req.employeeName}
                        </p>
                        <span className="text-[10px] text-slate-400 font-semibold">{req.department}</span>
                      </div>
                    </td>

                    {/* Leave Category Type */}
                    <td className="py-4.5 px-6 font-bold text-slate-600 dark:text-slate-300">
                      {req.leaveType}
                    </td>

                    {/* Date duration */}
                    <td className="py-4.5 px-6">
                      <div className="flex items-center gap-1 font-semibold text-foreground">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>
                          {new Date(req.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          {" - "}
                          {new Date(req.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                      </div>
                    </td>

                    {/* Total days */}
                    <td className="py-4.5 px-6 font-black text-foreground">
                      {req.days} {req.days === 1 ? "day" : "days"}
                    </td>

                    {/* Reason statement */}
                    <td className="py-4.5 px-6 max-w-xs">
                      <p className="text-slate-500 font-medium truncate" title={req.reason}>
                        {req.reason}
                      </p>
                    </td>

                    {/* Applied date */}
                    <td className="py-4.5 px-6 text-slate-400 font-medium">
                      {new Date(req.appliedDate).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </td>

                    {/* Status Badge */}
                    <td className="py-4.5 px-6">
                      <span className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-extrabold uppercase tracking-widest ${getStatusBadge(req.status)}`}>
                        {req.status}
                      </span>
                    </td>

                    {/* Approval Action controls */}
                    <td className="py-4.5 px-6 text-right">
                      {req.status === "Pending" ? (
                        <div className="flex items-center justify-end gap-2.5">
                          {/* Approve Button */}
                          <button
                            onClick={() => updateLeaveStatus(req.id, "Approved")}
                            className="p-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500 hover:text-white text-emerald-500 hover:border-emerald-600 transition-all active:scale-95 flex items-center justify-center"
                            title="Approve leave request"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          
                          {/* Reject Button */}
                          <button
                            onClick={() => updateLeaveStatus(req.id, "Rejected")}
                            className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500 hover:text-white text-rose-500 hover:border-rose-600 transition-all active:scale-95 flex items-center justify-center"
                            title="Reject leave request"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider pr-1.5">Processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-16 text-center flex flex-col items-center justify-center">
              <Inbox className="w-10 h-10 text-muted-foreground/30 mb-2" />
              <p className="text-xs text-muted-foreground">No leave request logs found.</p>
            </div>
          )}
        </div>
      </div>

      {/* --- APPLY LEAVE REQUEST MODAL DIALOG --- */}
      <AnimatePresence>
        {isApplyModalOpen && (
          <LeaveRequestModal 
            isOpen={isApplyModalOpen}
            onClose={() => setIsApplyModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
