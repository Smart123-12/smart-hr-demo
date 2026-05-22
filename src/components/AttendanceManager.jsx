import React, { useContext, useState, useMemo } from "react";
import { HRContext } from "../context/HRContext";
import { Calendar, UserCheck, UserX, Clock, Search, HelpCircle, Check, X, Watch } from "lucide-react";
import { motion } from "framer-motion";

export default function AttendanceManager() {
  const { employees, attendance, markAttendance } = useContext(HRContext);
  const [selectedDate, setSelectedDate] = useState("2026-05-22"); // Default demo date
  const [searchTerm, setSearchTerm] = useState("");

  // --- Compile attendance records for selected date ---
  const currentAttendance = useMemo(() => {
    const list = attendance.filter((a) => a.date === selectedDate);
    const map = {};
    list.forEach((item) => {
      map[item.employeeId] = item;
    });
    return map;
  }, [attendance, selectedDate]);

  // --- Aggregate Stats for Selected Date ---
  const stats = useMemo(() => {
    const activeEmployees = employees.filter(e => e.status !== "Suspended");
    const total = activeEmployees.length;
    
    let present = 0;
    let absent = 0;
    let late = 0;

    activeEmployees.forEach((emp) => {
      const record = currentAttendance[emp.id];
      if (record) {
        if (record.status === "Present") {
          present++;
          // check if they were late based on timeIn (e.g. after 09:00 AM)
          if (record.timeIn !== "-" && record.timeIn !== "09:00 AM" && !record.timeIn.startsWith("08:")) {
            late++;
          }
        } else if (record.status === "Absent") {
          absent++;
        }
      } else {
        absent++; // default is absent if no log
      }
    });

    const rate = total > 0 ? Math.round((present / total) * 100) : 0;
    return {
      total,
      present,
      absent,
      late,
      rate
    };
  }, [employees, currentAttendance]);

  // --- Filtered Roster list ---
  const filteredRoster = useMemo(() => {
    return employees
      .filter(e => e.status !== "Suspended")
      .filter((emp) => {
        return (
          emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.department.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
  }, [employees, searchTerm]);

  return (
    <div className="space-y-6 page-transition">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-foreground tracking-tight">Attendance Logs</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Track daily check-ins and log statuses.</p>
        </div>

        {/* Date Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-muted-foreground">Select Day:</span>
          <div className="relative">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="pl-3 pr-8 py-2 bg-card hover:bg-muted border border-border rounded-xl text-xs font-bold text-foreground outline-none cursor-pointer select-none transition-colors"
            />
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Stats Summary widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Present Rate Widget */}
        <div className="p-5 rounded-2xl glassmorphism border border-border/80 flex items-center justify-between bg-gradient-to-br from-emerald-500/10 to-teal-500/5">
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Attendance Rate</p>
            <h3 className="text-3xl font-black text-foreground tracking-tight">{stats.rate}%</h3>
            <p className="text-[10px] text-muted-foreground/80 font-medium">On-duty today</p>
          </div>
          
          {/* Radial Circular Progress circle indicator */}
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="28"
                cy="28"
                r="24"
                stroke="currentColor"
                strokeWidth="4.5"
                fill="transparent"
                className="text-slate-200 dark:text-slate-800"
              />
              <circle
                cx="28"
                cy="28"
                r="24"
                stroke="currentColor"
                strokeWidth="4.5"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 24}
                strokeDashoffset={2 * Math.PI * 24 * (1 - stats.rate / 100)}
                className="text-emerald-500 transition-all duration-500"
              />
            </svg>
            <span className="absolute text-[10px] font-black text-foreground">{stats.present}/{stats.total}</span>
          </div>
        </div>

        {/* Present Today widget */}
        <div className="p-5 rounded-2xl glassmorphism border border-border/80 flex items-center justify-between bg-gradient-to-br from-blue-500/10 to-indigo-500/5">
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Present Count</p>
            <h3 className="text-3xl font-black text-foreground tracking-tight">{stats.present}</h3>
            <p className="text-[10px] text-muted-foreground/80 font-medium">Marked present</p>
          </div>
          <div className="p-3 bg-blue-500/15 text-blue-500 rounded-xl">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Late Today widget */}
        <div className="p-5 rounded-2xl glassmorphism border border-border/80 flex items-center justify-between bg-gradient-to-br from-amber-500/10 to-orange-500/5">
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Late Arrivals</p>
            <h3 className="text-3xl font-black text-foreground tracking-tight">{stats.late}</h3>
            <p className="text-[10px] text-muted-foreground/80 font-medium">Clocked in post 09:00 AM</p>
          </div>
          <div className="p-3 bg-amber-500/15 text-amber-500 rounded-xl">
            <Watch className="w-6 h-6" />
          </div>
        </div>

        {/* Absent Today widget */}
        <div className="p-5 rounded-2xl glassmorphism border border-border/80 flex items-center justify-between bg-gradient-to-br from-rose-500/10 to-red-500/5">
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Absent Count</p>
            <h3 className="text-3xl font-black text-foreground tracking-tight">{stats.absent}</h3>
            <p className="text-[10px] text-muted-foreground/80 font-medium">Not logged present</p>
          </div>
          <div className="p-3 bg-rose-500/15 text-rose-500 rounded-xl">
            <UserX className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Roster & marking panel */}
      <div className="glassmorphism p-5 rounded-2xl border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Inline Search Roster */}
        <div className="relative max-w-sm w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search roster list..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-card hover:bg-muted/50 border border-border rounded-xl text-xs placeholder-muted-foreground outline-none transition-all focus:border-blue-500 focus:bg-background"
          />
        </div>
        
        <div className="text-[10px] font-bold text-slate-400">
          Marking logs instantly update stats. Changes save to local cache automatically.
        </div>
      </div>

      {/* Roster Table */}
      <div className="glassmorphism-card border border-border/80 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          {filteredRoster.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-xs font-bold uppercase tracking-wider text-muted-foreground select-none">
                  <th className="py-4.5 px-6">Employee Member</th>
                  <th className="py-4.5 px-6">Department</th>
                  <th className="py-4.5 px-6">Current Status</th>
                  <th className="py-4.5 px-6">Logged Time-In</th>
                  <th className="py-4.5 px-6 text-right">Attendance Toggles</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-xs">
                {filteredRoster.map((emp) => {
                  const record = currentAttendance[emp.id];
                  const status = record ? record.status : "Absent"; // default fallback is absent
                  const timeIn = record ? record.timeIn : "-";

                  return (
                    <tr 
                      key={emp.id} 
                      className="hover:bg-muted/10 transition-colors group"
                    >
                      {/* Avatar name */}
                      <td className="py-4 px-6 flex items-center gap-3">
                        <img 
                          src={emp.avatar} 
                          alt={emp.fullName}
                          className="w-9 h-9 rounded-xl object-cover border border-border/80 bg-muted flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-foreground text-sm truncate">
                            {emp.fullName}
                          </p>
                          <span className="text-[10px] text-slate-400 font-mono font-bold block">{emp.id}</span>
                        </div>
                      </td>

                      {/* Department */}
                      <td className="py-4 px-6 font-semibold text-slate-500">
                        {emp.department}
                      </td>

                      {/* Current status display */}
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-1 rounded-md border text-[9px] font-extrabold uppercase tracking-widest ${
                          status === "Present" 
                            ? (timeIn !== "09:00 AM" && timeIn !== "-" && !timeIn.startsWith("08:") ? "bg-amber-500/10 text-amber-500 border-amber-500/30" : "bg-emerald-500/10 text-emerald-500 border-emerald-500/30")
                            : "bg-rose-500/10 text-rose-500 border-rose-500/30"
                        }`}>
                          {status === "Present" 
                            ? (timeIn !== "09:00 AM" && timeIn !== "-" && !timeIn.startsWith("08:") ? "Late Arrival" : "Present")
                            : "Absent"}
                        </span>
                      </td>

                      {/* Logged check in time */}
                      <td className="py-4 px-6 font-mono font-bold text-slate-400">
                        {timeIn}
                      </td>

                      {/* Radio Action buttons toggles */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* Present button toggle */}
                          <button
                            onClick={() => markAttendance(emp.id, "Present", selectedDate)}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border text-[10.5px] font-bold transition-all active:scale-95 ${
                              status === "Present"
                                ? "bg-emerald-500 border-emerald-600 text-white shadow-sm shadow-emerald-500/10"
                                : "bg-card border-border hover:bg-emerald-500/10 text-slate-500 hover:text-emerald-500"
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            Present
                          </button>

                          {/* Absent button toggle */}
                          <button
                            onClick={() => markAttendance(emp.id, "Absent", selectedDate)}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border text-[10.5px] font-bold transition-all active:scale-95 ${
                              status === "Absent"
                                ? "bg-rose-500 border-rose-600 text-white shadow-sm shadow-rose-500/10"
                                : "bg-card border-border hover:bg-rose-500/10 text-slate-500 hover:text-rose-500"
                            }`}
                          >
                            <X className="w-3.5 h-3.5" />
                            Absent
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              No matching employees on the current roster.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
