import React, { useState, useContext, useEffect } from "react";
import { HRContext } from "../context/HRContext";
import { X, Briefcase, Mail, Phone, Calendar, User, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

export default function EmployeeModal({ isOpen, employee = null, onClose }) {
  const { addEmployee, updateEmployee } = useContext(HRContext);

  const isEditMode = !!employee;

  // --- Form States ---
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [position, setPosition] = useState("");
  const [salary, setSalary] = useState("");
  const [joiningDate, setJoiningDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [status, setStatus] = useState("Active");

  // Pre-fill form if editing
  useEffect(() => {
    if (employee) {
      setFullName(employee.fullName);
      setEmail(employee.email);
      setPhone(employee.phone);
      setDepartment(employee.department);
      setPosition(employee.position);
      setSalary(employee.salary);
      setJoiningDate(employee.joiningDate);
      setStatus(employee.status);
    }
  }, [employee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!fullName || !email || !phone || !position || !salary || !joiningDate) return;

    const payload = {
      fullName,
      email,
      phone,
      department,
      position,
      salary: Number(salary),
      joiningDate,
      status
    };

    if (isEditMode) {
      updateEmployee(employee.id, payload);
    } else {
      addEmployee(payload);
    }
    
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
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl glassmorphism border border-border shadow-2xl p-6 md:p-8 text-left"
      >
        {/* Header banner */}
        <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-6">
          <div>
            <h2 className="text-base md:text-lg font-black text-foreground">
              {isEditMode ? "Edit Employee Records" : "Register New Employee"}
            </h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {isEditMode ? `Updating database profile for ${employee.id}` : "Configure new system credential entry"}
            </p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Full Name */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border hover:border-slate-500/30 focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                Corporate Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  placeholder="john.doe@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border hover:border-slate-500/30 focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                Phone Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border hover:border-slate-500/30 focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
                />
              </div>
            </div>

            {/* Department selector */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                Department Allocation
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-bold text-foreground outline-none cursor-pointer focus:border-blue-500"
              >
                <option value="Engineering">Engineering</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
              </select>
            </div>

            {/* Position */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                Corporate Designation
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                  <Briefcase className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Software Engineer"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border hover:border-slate-500/30 focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
                />
              </div>
            </div>

            {/* Monthly Salary */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                Monthly Gross Salary (INR)
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                  <DollarSign className="w-4 h-4" />
                </div>
                <input
                  type="number"
                  required
                  placeholder="75000"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border hover:border-slate-500/30 focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
                />
              </div>
            </div>

            {/* Joining Date */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                Date of Joining
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  type="date"
                  required
                  value={joiningDate}
                  onChange={(e) => setJoiningDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border hover:border-slate-500/30 focus:border-blue-500 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
                />
              </div>
            </div>

            {/* Status Select */}
            {isEditMode && (
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-400 mb-1.5">
                  Employment Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900/10 dark:bg-slate-900/40 border border-border rounded-xl text-xs font-bold text-foreground outline-none cursor-pointer focus:border-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            )}
          </div>

          {/* Form Actions footer */}
          <div className="flex items-center justify-end gap-2.5 pt-6 border-t border-border/60 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-bold transition-all active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md active:scale-95"
            >
              {isEditMode ? "Save Changes" : "Create Profile"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
