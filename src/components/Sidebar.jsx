import React, { useContext } from "react";
import { HRContext } from "../context/HRContext";
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  CalendarDays, 
  Settings, 
  LogOut, 
  ShieldCheck,
  X 
} from "lucide-react";

export default function Sidebar({ isOpen, setIsOpen }) {
  const { activeTab, setActiveTab, logoutUser, currentUser } = useContext(HRContext);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "employees", label: "Employees", icon: Users },
    { id: "attendance", label: "Attendance", icon: CalendarCheck },
    { id: "leaves", label: "Leaves", icon: CalendarDays },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setIsOpen(false); // Close mobile drawer when selection changes
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 text-slate-300">
      {/* Sidebar Header Brand */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 shadow-md shadow-blue-500/10">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white leading-tight">SmartHR</h2>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Demo Console</span>
          </div>
        </div>
        
        {/* Close Button on Mobile Drawer */}
        <button 
          onClick={() => setIsOpen(false)}
          className="md:hidden p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Menu Options */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform group-hover:scale-105 ${
                isActive ? "text-white" : "text-slate-400 group-hover:text-white"
              }`} />
              {item.label}
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-ping" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Logged in User Profile Footer inside Sidebar */}
      {currentUser && (
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3 mb-3">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-10 h-10 rounded-full border border-slate-800 object-cover"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 font-medium truncate">{currentUser.role}</p>
            </div>
          </div>
          
          <button
            onClick={logoutUser}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-rose-950/20 hover:border-rose-900/30 hover:text-rose-400 text-xs font-bold transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:block fixed top-0 left-0 bottom-0 w-64 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop blur overlay */}
          <div 
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
          />
          {/* Slide out drawer panel */}
          <div className="relative flex flex-col w-64 max-w-xs h-full z-10 animate-fadeIn">
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
}
