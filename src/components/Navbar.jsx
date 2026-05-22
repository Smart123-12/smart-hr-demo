import React, { useContext, useState } from "react";
import { HRContext } from "../context/HRContext";
import { 
  Menu, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  CheckCircle,
  Inbox,
  User 
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar({ mobileSidebarOpen, setMobileSidebarOpen }) {
  const { 
    currentUser, 
    theme, 
    setTheme, 
    notifications, 
    clearUnreadNotifications,
    searchQuery,
    setSearchQuery,
    activeTab
  } = useContext(HRContext);

  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "leave":
        return <span className="p-1.5 bg-amber-500/10 text-amber-500 rounded-lg"><Inbox className="w-4 h-4" /></span>;
      case "employee":
        return <span className="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg"><User className="w-4 h-4" /></span>;
      case "system":
      default:
        return <span className="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg"><CheckCircle className="w-4 h-4" /></span>;
    }
  };

  return (
    <header className="sticky top-0 z-20 w-full glassmorphism border-b border-border/80 px-4 md:px-8 py-3.5 flex items-center justify-between">
      {/* Mobile Drawer Trigger & Search */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="md:hidden p-2 rounded-xl border border-border bg-background hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Live Search Bar */}
        {activeTab === "employees" && (
          <div className="relative max-w-md w-full hidden sm:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Quick search employee directory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-muted/40 hover:bg-muted/70 focus:bg-background border border-border focus:border-primary/80 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm placeholder-muted-foreground outline-none transition-all"
            />
          </div>
        )}
      </div>

      {/* Global Actions Panel */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border border-border bg-card hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-all active:scale-95"
          title="Toggle Application Theme"
        >
          {theme === "dark" ? (
            <Sun className="w-4.5 h-4.5 text-amber-500 animate-spin" style={{ animationDuration: "10s" }} />
          ) : (
            <Moon className="w-4.5 h-4.5 text-blue-600 hover:rotate-12 transition-transform" />
          )}
        </button>

        {/* Notifications Icon with Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifDropdownOpen(!notifDropdownOpen);
              setProfileDropdownOpen(false);
            }}
            className={`p-2.5 rounded-xl border border-border bg-card hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-all active:scale-95 relative ${
              notifDropdownOpen ? "bg-muted text-foreground" : ""
            }`}
          >
            <Bell className="w-4.5 h-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-[10px] font-black text-white rounded-full flex items-center justify-center animate-bounce shadow-md">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Card */}
          <AnimatePresence>
            {notifDropdownOpen && (
              <>
                {/* Backdrop closer */}
                <div onClick={() => setNotifDropdownOpen(false)} className="fixed inset-0 z-10" />
                
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2.5 w-80 md:w-96 rounded-2xl glassmorphism shadow-2xl border border-border overflow-hidden z-20"
                >
                  <div className="px-5 py-4 border-b border-border/80 bg-muted/20 flex items-center justify-between">
                    <h3 className="font-bold text-sm text-foreground">Audit Log & Notifications</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={() => {
                          clearUnreadNotifications();
                          setNotifDropdownOpen(false);
                        }}
                        className="text-[11px] font-bold text-primary hover:text-primary/80 transition-colors"
                      >
                        Clear unread
                      </button>
                    )}
                  </div>
                  
                  <div className="max-h-[320px] overflow-y-auto divide-y divide-border/60">
                    {notifications.length > 0 ? (
                      notifications.map((notif) => (
                        <div 
                          key={notif.id} 
                          className={`p-4 flex gap-3 text-left transition-colors hover:bg-muted/20 ${
                            notif.unread ? "bg-primary/5 dark:bg-primary/10" : ""
                          }`}
                        >
                          <div className="flex-shrink-0 mt-0.5">
                            {getNotificationIcon(notif.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className={`text-xs font-bold text-foreground ${notif.unread ? "pr-2" : ""}`}>
                                {notif.title}
                              </p>
                              {notif.unread && (
                                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full flex-shrink-0" />
                              )}
                            </div>
                            <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                              {notif.message}
                            </p>
                            <span className="text-[9px] text-muted-foreground/70 block mt-1 font-medium">
                              {notif.time}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 px-4 text-center text-muted-foreground flex flex-col items-center justify-center">
                        <Bell className="w-8 h-8 text-muted-foreground/30 mb-2" />
                        <p className="text-xs">No active notification events.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown Badge */}
        {currentUser && (
          <div className="relative">
            <button
              onClick={() => {
                setProfileDropdownOpen(!profileDropdownOpen);
                setNotifDropdownOpen(false);
              }}
              className="flex items-center gap-2 p-1.5 pr-3 rounded-xl border border-border bg-card hover:bg-muted/40 transition-all select-none active:scale-95"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-7 h-7 rounded-lg border border-border object-cover"
              />
              <span className="text-xs font-bold hidden sm:block max-w-[90px] truncate">
                {currentUser.name.split(" ")[0]}
              </span>
            </button>

            {/* Profile Dropdown Menu */}
            <AnimatePresence>
              {profileDropdownOpen && (
                <>
                  <div onClick={() => setProfileDropdownOpen(false)} className="fixed inset-0 z-10" />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2.5 w-52 rounded-xl glassmorphism shadow-2xl border border-border p-2 z-20"
                  >
                    <div className="px-3 py-2 border-b border-border/60 text-left mb-1">
                      <p className="text-xs font-bold leading-none">{currentUser.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-1 truncate">{currentUser.email}</p>
                    </div>
                    <div className="text-left text-xs font-semibold text-muted-foreground flex flex-col gap-1 p-1">
                      <div className="px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-bold bg-muted/40 text-slate-500">
                        {currentUser.role}
                      </div>
                      <div className="px-3 py-2 text-slate-400">
                        Corporate ID: <span className="font-mono text-foreground font-bold">HR-ADM-02</span>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </header>
  );
}
