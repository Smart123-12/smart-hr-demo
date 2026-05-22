import React from "react";
import { X, Briefcase, Mail, Phone, Calendar, DollarSign, ShieldAlert, Award, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function EmployeeDetailsModal({ isOpen, employee, onClose }) {
  if (!employee) return null;

  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/30";
      case "Suspended":
        return "bg-rose-500/10 text-rose-500 border-rose-500/30";
      case "On Leave":
      default:
        return "bg-amber-500/10 text-amber-500 border-amber-500/30";
    }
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

      {/* Modal Profile Showcase Panel */}
      <motion.div 
        initial={{ scale: 0.95, y: 15, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 15, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-full max-w-lg rounded-2xl glassmorphism border border-border shadow-2xl p-6 text-left overflow-hidden"
      >
        {/* Glow styling elements */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl" />

        {/* Header toolbar */}
        <div className="flex justify-end absolute top-4 right-4 z-10">
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg border border-border bg-card/80 hover:bg-muted text-slate-400 hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Card Header */}
        <div className="flex flex-col items-center text-center pb-6 border-b border-border/60 relative">
          <img 
            src={employee.avatar} 
            alt={employee.fullName}
            className="w-24 h-24 rounded-2xl object-cover border-2 border-primary/20 bg-muted shadow-lg mb-4"
          />
          <h3 className="text-xl font-black text-foreground tracking-tight">{employee.fullName}</h3>
          <p className="text-xs text-primary font-bold mt-1 flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5 text-primary" />
            {employee.position}
          </p>
          <span className="text-[10px] text-muted-foreground font-semibold mt-0.5 uppercase tracking-widest">
            {employee.department} Department
          </span>

          <div className="mt-3.5 flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-lg border text-[9px] font-extrabold uppercase tracking-widest ${getStatusStyle(employee.status)}`}>
              {employee.status}
            </span>
            <span className="px-2.5 py-1 rounded-lg border border-border bg-muted/30 text-[9px] font-mono font-bold text-slate-400">
              {employee.id}
            </span>
          </div>
        </div>

        {/* Details Grid Info */}
        <div className="py-6 space-y-4">
          <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">Corporate File Details</h4>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Salary */}
            <div className="p-3.5 rounded-xl border border-border/60 bg-muted/10 flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                <DollarSign className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <span className="text-[9px] text-muted-foreground uppercase tracking-wider block leading-none">Gross Salary</span>
                <span className="text-xs font-bold text-foreground block mt-1">₹{employee.salary.toLocaleString("en-IN")} <span className="text-[8px] font-normal text-muted-foreground">/mo</span></span>
              </div>
            </div>

            {/* Joining Date */}
            <div className="p-3.5 rounded-xl border border-border/60 bg-muted/10 flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg">
                <Calendar className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <span className="text-[9px] text-muted-foreground uppercase tracking-wider block leading-none">Joining Date</span>
                <span className="text-xs font-bold text-foreground block mt-1">
                  {new Date(employee.joiningDate).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Email Address */}
            <a 
              href={`mailto:${employee.email}`}
              className="p-3.5 rounded-xl border border-border/60 bg-muted/10 flex items-center gap-3 hover:border-blue-500/20 hover:bg-blue-500/[0.02] transition-all group"
            >
              <div className="p-2 bg-cyan-500/10 text-cyan-500 rounded-lg group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                <Mail className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0 text-left">
                <span className="text-[9px] text-muted-foreground uppercase tracking-wider block leading-none">Email address</span>
                <span className="text-xs font-bold text-foreground block mt-1 truncate group-hover:text-primary transition-colors">{employee.email}</span>
              </div>
            </a>

            {/* Phone Number */}
            <a 
              href={`tel:${employee.phone}`}
              className="p-3.5 rounded-xl border border-border/60 bg-muted/10 flex items-center gap-3 hover:border-blue-500/20 hover:bg-blue-500/[0.02] transition-all group"
            >
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <Phone className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0 text-left">
                <span className="text-[9px] text-muted-foreground uppercase tracking-wider block leading-none">Phone Number</span>
                <span className="text-xs font-bold text-foreground block mt-1 truncate group-hover:text-primary transition-colors">{employee.phone}</span>
              </div>
            </a>
          </div>
        </div>

        {/* History / Performance Overview Panel */}
        <div className="border-t border-border/60 pt-5 mt-2 flex flex-col gap-3">
          <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">Activity Overview</h4>
          
          <div className="p-3.5 rounded-xl bg-card border border-border/80 flex items-start gap-3">
            <div className="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg mt-0.5">
              <Award className="w-4 h-4" />
            </div>
            <div className="min-w-0 text-left">
              <h5 className="text-xs font-bold text-foreground">Premium Profile Verified</h5>
              <p className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">
                Employee record matches corporate database registries. 100% attendance metrics verified.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
