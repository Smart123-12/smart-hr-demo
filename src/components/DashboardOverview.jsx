import React, { useContext, useMemo } from "react";
import { HRContext } from "../context/HRContext";
import { 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  TrendingUp, 
  Calendar,
  Sparkles,
  Award
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from "recharts";
import { motion } from "framer-motion";
import { upcomingHolidays, mockAttendanceTrend, mockEmployeeGrowth, mockEmployeeActivity } from "../data/mockData";

export default function DashboardOverview() {
  const { employees, leaveRequests, attendance, theme } = useContext(HRContext);

  const todayStr = "2026-05-22"; // Constant demo date matching mockData

  // --- Dynamic Stat Calculations ---
  const stats = useMemo(() => {
    const total = employees.length;
    
    // Get today's attendance records
    const todayAttendance = attendance.filter(a => a.date === todayStr);
    const present = todayAttendance.filter(a => a.status === "Present").length;
    const absent = todayAttendance.filter(a => a.status === "Absent").length;
    
    // Fallback: If no records exist yet for this date, estimate or count active status
    const pendingLeavesCount = leaveRequests.filter(l => l.status === "Pending").length;

    // Attendance health percentage
    const activeCount = employees.filter(e => e.status === "Active").length;
    const rate = total > 0 ? Math.round((present / (total - pendingLeavesCount)) * 100) : 0;
    const safeRate = isNaN(rate) || !isFinite(rate) ? 92 : Math.min(100, Math.max(0, rate));

    return {
      total,
      present,
      absent: total - present - pendingLeavesCount > 0 ? total - present - pendingLeavesCount : absent,
      pendingLeaves: pendingLeavesCount,
      attendanceRate: safeRate
    };
  }, [employees, attendance, leaveRequests]);

  // --- Dynamically calculate Department Distribution based on real employees state ---
  const deptData = useMemo(() => {
    const counts = {};
    employees.forEach(emp => {
      counts[emp.department] = (counts[emp.department] || 0) + 1;
    });

    const colors = {
      "Engineering": "#3b82f6",
      "Human Resources": "#6366f1",
      "Design": "#06b6d4",
      "Marketing": "#10b981",
      "Sales": "#f59e0b"
    };

    return Object.keys(counts).map(dept => ({
      name: dept,
      value: counts[dept],
      color: colors[dept] || "#8884d8"
    }));
  }, [employees]);

  // Framer Motion entry configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 25 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 page-transition"
    >
      {/* Welcome Hero / Header banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glassmorphism p-6 rounded-2xl border border-border/80 relative overflow-hidden">
        {/* Glow backdrop decorator */}
        <div className="absolute right-0 top-0 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl" />
        
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-tr from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/15 flex-shrink-0 animate-bounce" style={{ animationDuration: "3s" }}>
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-foreground tracking-tight">SmartHR Workspace Overview</h1>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium">
              Real-time administrative stats and employee logs for Friday, May 22, 2026.
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 self-start md:self-center">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest bg-muted px-2.5 py-1.5 rounded-lg border border-border">
            System Live
          </span>
        </div>
      </div>

      {/* Dynamic Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { title: "Total Roster Size", value: stats.total, sub: "Registered Employees", icon: Users, color: "from-blue-600/10 to-indigo-600/5 hover:border-blue-500/30", iconColor: "text-blue-500 bg-blue-500/10 dark:bg-blue-950/20" },
          { title: "On-Duty Today", value: stats.present, sub: `${stats.attendanceRate}% Attendance Rate`, icon: UserCheck, color: "from-emerald-600/10 to-teal-600/5 hover:border-emerald-500/30", iconColor: "text-emerald-500 bg-emerald-500/10 dark:bg-emerald-950/20" },
          { title: "Out of Office", value: stats.absent, sub: "Not Marked Present", icon: UserX, color: "from-rose-600/10 to-red-600/5 hover:border-rose-500/30", iconColor: "text-rose-500 bg-rose-500/10 dark:bg-rose-950/20" },
          { title: "Pending Leaves", value: stats.pendingLeaves, sub: "Awaiting Action", icon: Clock, color: "from-amber-600/10 to-orange-600/5 hover:border-amber-500/30", iconColor: "text-amber-500 bg-amber-500/10 dark:bg-amber-950/20" }
        ].map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`p-5 rounded-2xl glassmorphism border border-border/80 flex items-center justify-between shadow-sm relative overflow-hidden bg-gradient-to-br ${c.color} transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="space-y-1 z-10">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{c.title}</p>
                <h3 className="text-3xl font-black text-foreground tracking-tight">{c.value}</h3>
                <p className="text-[11px] text-muted-foreground/90 font-medium">{c.sub}</p>
              </div>
              <div className={`p-3.5 rounded-xl ${c.iconColor} z-10 shadow-inner`}>
                <Icon className="w-6 h-6" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Analytics and Recharts Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Attendance Trends - Recharts Area Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glassmorphism-card p-6 border border-border/80 relative">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-base text-foreground tracking-tight flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                Attendance Trend
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">Weekly logging statistics (Mon - Fri)</p>
            </div>
            <span className="text-[10px] font-bold bg-primary/10 text-primary px-2.5 py-1.5 rounded-lg">Last 5 Days</span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockAttendanceTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAbsent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === "dark" ? "#1e293b" : "#e2e8f0"} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="custom-recharts-tooltip">
                          <p className="font-bold text-slate-800 dark:text-slate-100 border-b border-border/60 pb-1 mb-1.5">{label}</p>
                          <p className="text-blue-500">Present: <span className="font-bold">{payload[0].value}</span></p>
                          <p className="text-rose-500">Absent: <span className="font-bold">{payload[1].value}</span></p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', fontWeight: '600' }} />
                <Area type="monotone" dataKey="Present" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorPresent)" />
                <Area type="monotone" dataKey="Absent" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorAbsent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Department Breakdowns - Donut Pie Chart */}
        <motion.div variants={itemVariants} className="glassmorphism-card p-6 border border-border/80">
          <h3 className="font-bold text-base text-foreground tracking-tight mb-1">
            Department Allocation
          </h3>
          <p className="text-xs text-muted-foreground mb-6">Staff distribution count by department</p>

          <div className="h-56 relative flex items-center justify-center">
            {deptData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deptData}
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={76}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {deptData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="custom-recharts-tooltip">
                            <p className="font-bold" style={{ color: payload[0].payload.color }}>
                              {payload[0].name}
                            </p>
                            <p className="text-foreground text-[10px] mt-0.5">
                              Team Size: <span className="font-black">{payload[0].value}</span>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-xs text-muted-foreground">No employees found.</div>
            )}
            
            {/* Center Label inside Donut */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-foreground">{employees.length}</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Members</span>
            </div>
          </div>

          {/* Department Legend Items */}
          <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] font-bold">
            {deptData.map((d, i) => (
              <div key={i} className="flex items-center gap-1.5 px-2 py-1 bg-muted/40 rounded-md border border-border/40">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                <span className="truncate text-muted-foreground pr-1">{d.name}</span>
                <span className="text-foreground ml-auto">{d.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Employee Growth chart - Bar Chart */}
        <motion.div variants={itemVariants} className="glassmorphism-card p-6 border border-border/80">
          <h3 className="font-bold text-base text-foreground tracking-tight mb-1">
            Employee Hiring Growth
          </h3>
          <p className="text-xs text-muted-foreground mb-6">Staff count updates by month (2026)</p>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockEmployeeGrowth} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === "dark" ? "#1e293b" : "#e2e8f0"} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="custom-recharts-tooltip text-blue-500">
                          Total Roster: <span className="font-bold">{payload[0].value}</span>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="Count" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Activities Logs */}
        <motion.div variants={itemVariants} className="glassmorphism-card p-6 border border-border/80">
          <h3 className="font-bold text-base text-foreground tracking-tight mb-1">
            Workspace Activity Log
          </h3>
          <p className="text-xs text-muted-foreground mb-6">Recent user and administrator events</p>

          <div className="space-y-4 max-h-[250px] overflow-y-auto pr-1">
            {mockEmployeeActivity.map((activity, index) => (
              <div key={index} className="flex gap-3 text-left">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-foreground">
                    {activity.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                    {activity.action} <span className="font-mono text-foreground font-semibold">({activity.details})</span>
                  </p>
                  <span className="text-[9px] text-muted-foreground/60 block mt-0.5">{activity.date}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Holidays Widget */}
        <motion.div variants={itemVariants} className="glassmorphism-card p-6 border border-border/80">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-bold text-base text-foreground tracking-tight flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              Calendar Holidays
            </h3>
            <span className="text-[9px] font-black text-slate-500 bg-muted px-2 py-1 rounded border">2026</span>
          </div>
          <p className="text-xs text-muted-foreground mb-6">Upcoming scheduled corporate days-off</p>

          <div className="space-y-3.5 max-h-[250px] overflow-y-auto">
            {upcomingHolidays.map((h) => (
              <div 
                key={h.id} 
                className="flex items-center justify-between p-3 rounded-xl bg-card border border-border/60 hover:border-indigo-500/20 transition-all hover:bg-muted/10 group"
              >
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-foreground truncate group-hover:text-indigo-400 transition-colors">
                    {h.name}
                  </h4>
                  <p className="text-[10px] text-muted-foreground font-semibold mt-0.5">{h.type} Holiday</p>
                </div>
                
                <div className="text-right flex-shrink-0 bg-muted px-2.5 py-1.5 rounded-lg border">
                  <span className="text-[10px] font-black text-foreground block leading-tight">
                    {h.date.split("-")[2]}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider font-bold text-slate-400 block mt-0.5">
                    {new Date(h.date).toLocaleDateString("en-US", { month: "short" })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Google Analytics-Style Custom Performance Analytics Card */}
      <motion.div variants={itemVariants} className="p-6 rounded-2xl glassmorphism border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden bg-gradient-to-r from-blue-600/10 via-indigo-600/5 to-cyan-500/5">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-tr from-indigo-500 to-cyan-400 text-white rounded-xl shadow-lg flex-shrink-0">
            <Award className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h4 className="text-sm font-black text-foreground">Operational Efficiency Rating</h4>
            <p className="text-xs text-muted-foreground mt-0.5 max-w-xl">
              Calculated on active personnel, timely clock-ins, and leave processing. Company currently operates at optimal performance indexes.
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-5 bg-card/60 backdrop-blur border rounded-2xl px-5 py-4 self-stretch md:self-auto justify-center">
          <div className="text-center">
            <span className="text-2xl font-black text-emerald-500 block">94.8%</span>
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Health Score</span>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <span className="text-2xl font-black text-indigo-500 block">0.8%</span>
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Late Ratio</span>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <span className="text-2xl font-black text-emerald-500 block">3h</span>
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Avg Leave Turn</span>
          </div>
        </div>
      </motion.div>

    </motion.div>
  );
}
