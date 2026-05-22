import React, { useContext, useState } from "react";
import { HRContext } from "../context/HRContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardOverview from "../components/DashboardOverview";
import EmployeeList from "../components/EmployeeList";
import AttendanceManager from "../components/AttendanceManager";
import LeaveManager from "../components/LeaveManager";
import SettingsManager from "../components/SettingsManager";
import Toast from "../components/Toast";

export default function DashboardPage() {
  const { activeTab } = useContext(HRContext);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Render correct sub-module based on current navigation menu selection
  const renderActiveView = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />;
      case "employees":
        return <EmployeeList />;
      case "attendance":
        return <AttendanceManager />;
      case "leaves":
        return <LeaveManager />;
      case "settings":
        return <SettingsManager />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground transition-colors duration-300 font-sans">
      {/* Sidebar Navigation */}
      <Sidebar 
        isOpen={mobileSidebarOpen} 
        setIsOpen={setMobileSidebarOpen} 
      />

      {/* Main Panel */}
      <div className="flex-1 flex flex-col md:pl-64 min-w-0 transition-all duration-300">
        {/* Navbar */}
        <Navbar 
          mobileSidebarOpen={mobileSidebarOpen}
          setMobileSidebarOpen={setMobileSidebarOpen}
        />

        {/* Dynamic Inner Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto w-full">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Elegant Global Toasts */}
      <Toast />
    </div>
  );
}
