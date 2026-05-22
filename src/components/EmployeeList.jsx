import React, { useContext, useState, useMemo } from "react";
import { HRContext } from "../context/HRContext";
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit3, 
  Trash2,
  SlidersHorizontal,
  Briefcase,
  Mail,
  Phone,
  Calendar,
  AlertCircle
} from "lucide-react";
import EmployeeModal from "./EmployeeModal";
import EmployeeDetailsModal from "./EmployeeDetailsModal";
import { motion, AnimatePresence } from "framer-motion";

export default function EmployeeList() {
  const { employees, deleteEmployee, searchQuery, setSearchQuery } = useContext(HRContext);
  
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingEmp, setEditingEmp] = useState(null);
  const [viewingEmp, setViewingEmp] = useState(null);

  // --- Filtering Logic ---
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchSearch = 
        emp.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchDept = selectedDept === "All" || emp.department === selectedDept;
      const matchStatus = selectedStatus === "All" || emp.status === selectedStatus;

      return matchSearch && matchDept && matchStatus;
    });
  }, [employees, searchQuery, selectedDept, selectedStatus]);

  // --- CSV Export Helper ---
  const handleExportCSV = () => {
    if (filteredEmployees.length === 0) return;
    
    // Header Row
    const headers = ["Employee ID", "Full Name", "Email", "Phone", "Department", "Position", "Salary (INR)", "Joining Date", "Status"];
    
    // Map rows
    const rows = filteredEmployees.map(emp => [
      emp.id,
      `"${emp.fullName.replace(/"/g, '""')}"`,
      emp.email,
      emp.phone,
      emp.department,
      `"${emp.position.replace(/"/g, '""')}"`,
      emp.salary,
      emp.joiningDate,
      emp.status
    ]);
    
    // Combine to string
    const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    // Create download link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `SmartHR_Employees_Export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/25";
      case "Suspended":
        return "bg-rose-500/10 text-rose-500 border-rose-500/25";
      case "On Leave":
      default:
        return "bg-amber-500/10 text-amber-500 border-amber-500/25";
    }
  };

  return (
    <div className="space-y-6 page-transition">
      {/* Title Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-foreground tracking-tight">Employee Directory</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Manage details, active profiles, and departments.</p>
        </div>
        
        {/* Actions buttons */}
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleExportCSV}
            disabled={filteredEmployees.length === 0}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-bold transition-all disabled:opacity-50"
            title="Download list in CSV format"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/15"
          >
            <Plus className="w-4.5 h-4.5" />
            Add Employee
          </button>
        </div>
      </div>

      {/* Searching & Filters Glass Card */}
      <div className="glassmorphism p-5 rounded-2xl border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Inline Mobile Searchbar */}
        <div className="relative max-w-sm w-full md:hidden">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search employee details..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-muted/40 hover:bg-muted/70 focus:bg-background border border-border focus:border-primary/80 focus:ring-1 focus:ring-primary/20 rounded-xl text-xs placeholder-muted-foreground outline-none transition-all"
          />
        </div>

        {/* Desktop Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3.5 w-full justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card/60 text-xs font-semibold text-muted-foreground">
              <Filter className="w-3.5 h-3.5" />
              <span>Filters:</span>
            </div>

            {/* Department Dropdown */}
            <div className="relative">
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="pl-3 pr-8 py-2 bg-card hover:bg-muted/50 border border-border rounded-xl text-xs font-bold text-foreground outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="All">All Departments</option>
                <option value="Engineering">Engineering</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
              </select>
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-muted-foreground">
                <SlidersHorizontal className="w-3 h-3" />
              </span>
            </div>

            {/* Status Dropdown */}
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="pl-3 pr-8 py-2 bg-card hover:bg-muted/50 border border-border rounded-xl text-xs font-bold text-foreground outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Suspended">Suspended</option>
              </select>
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-muted-foreground">
                <SlidersHorizontal className="w-3 h-3" />
              </span>
            </div>
          </div>
          
          <div className="text-[11px] font-bold text-slate-400">
            Showing {filteredEmployees.length} of {employees.length} records
          </div>
        </div>
      </div>

      {/* Directory Table Grid */}
      <div className="glassmorphism-card border border-border/80 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          {filteredEmployees.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-xs font-bold uppercase tracking-wider text-muted-foreground select-none">
                  <th className="py-4.5 px-6">Staff Member</th>
                  <th className="py-4.5 px-6">ID</th>
                  <th className="py-4.5 px-6">Department & Position</th>
                  <th className="py-4.5 px-6">Compensation</th>
                  <th className="py-4.5 px-6">Join Date</th>
                  <th className="py-4.5 px-6">Status</th>
                  <th className="py-4.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-xs">
                {filteredEmployees.map((emp) => (
                  <tr 
                    key={emp.id} 
                    className="hover:bg-muted/10 transition-colors group"
                  >
                    {/* Member Profile Avatar info */}
                    <td className="py-4 px-6 flex items-center gap-3">
                      <img 
                        src={emp.avatar} 
                        alt={emp.fullName}
                        className="w-9 h-9 rounded-xl object-cover border border-border/80 bg-muted flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-foreground text-sm truncate group-hover:text-primary transition-colors">
                          {emp.fullName}
                        </p>
                        <p className="text-[10px] text-muted-foreground truncate">{emp.email}</p>
                      </div>
                    </td>

                    {/* ID */}
                    <td className="py-4 px-6 font-mono font-bold text-slate-400">
                      {emp.id}
                    </td>

                    {/* Department & Position */}
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-semibold text-foreground">{emp.position}</span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Briefcase className="w-3 h-3 text-slate-500" />
                          {emp.department}
                        </span>
                      </div>
                    </td>

                    {/* Compensation Salary */}
                    <td className="py-4 px-6 font-bold text-foreground">
                      ₹{emp.salary.toLocaleString("en-IN")} <span className="text-[10px] text-slate-400 font-medium">/mo</span>
                    </td>

                    {/* Joining Date */}
                    <td className="py-4 px-6 text-slate-500 font-medium">
                      {new Date(emp.joiningDate).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-extrabold tracking-wide ${getStatusStyle(emp.status)}`}>
                        {emp.status}
                      </span>
                    </td>

                    {/* Quick Row actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* View */}
                        <button
                          onClick={() => setViewingEmp(emp)}
                          className="p-1.5 rounded-lg border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-all active:scale-95"
                          title="View Profile Showcase"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        
                        {/* Edit */}
                        <button
                          onClick={() => setEditingEmp(emp)}
                          className="p-1.5 rounded-lg border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-all active:scale-95"
                          title="Edit Details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        
                        {/* Delete */}
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete employee record for ${emp.fullName}?`)) {
                              deleteEmployee(emp.id);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-border bg-card hover:bg-rose-950/20 hover:border-rose-900/30 text-muted-foreground hover:text-rose-500 transition-all active:scale-95"
                          title="Remove Record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            // Beautiful custom empty state illustration
            <div className="py-16 px-4 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-muted/40 flex items-center justify-center text-muted-foreground mb-4 border border-dashed border-border/80">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-foreground">No records matched</h3>
              <p className="text-xs text-muted-foreground mt-1 max-w-sm">
                We couldn't find any employees matching the search filters. Try checking spelling or clearing filters!
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDept("All");
                  setSelectedStatus("All");
                }}
                className="mt-4 px-3.5 py-2 bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs rounded-xl border transition-all"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* --- ADD EMPLOYEE MODAL DIALOG --- */}
      <AnimatePresence>
        {isAddModalOpen && (
          <EmployeeModal 
            isOpen={isAddModalOpen} 
            onClose={() => setIsAddModalOpen(false)} 
          />
        )}
      </AnimatePresence>

      {/* --- EDIT EMPLOYEE MODAL DIALOG --- */}
      <AnimatePresence>
        {editingEmp && (
          <EmployeeModal 
            isOpen={!!editingEmp} 
            employee={editingEmp} 
            onClose={() => setEditingEmp(null)} 
          />
        )}
      </AnimatePresence>

      {/* --- DETAILED VIEW MODAL PROFILE DIALOG --- */}
      <AnimatePresence>
        {viewingEmp && (
          <EmployeeDetailsModal 
            isOpen={!!viewingEmp} 
            employee={viewingEmp} 
            onClose={() => setViewingEmp(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
