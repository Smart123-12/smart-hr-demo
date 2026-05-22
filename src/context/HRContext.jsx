import React, { createContext, useState, useEffect } from "react";
import {
  initialEmployees,
  initialLeaves,
  initialAttendance,
  initialNotifications
} from "../data/mockData";

export const HRContext = createContext();

export const HRProvider = ({ children }) => {
  // --- Load state from LocalStorage or fallback to Mock Data ---
  const [employees, setEmployees] = useState(() => {
    const local = localStorage.getItem("smarthr_employees");
    return local ? JSON.parse(local) : initialEmployees;
  });

  const [leaveRequests, setLeaveRequests] = useState(() => {
    const local = localStorage.getItem("smarthr_leaves");
    return local ? JSON.parse(local) : initialLeaves;
  });

  const [attendance, setAttendance] = useState(() => {
    const local = localStorage.getItem("smarthr_attendance");
    return local ? JSON.parse(local) : initialAttendance;
  });

  const [notifications, setNotifications] = useState(() => {
    const local = localStorage.getItem("smarthr_notifications");
    return local ? JSON.parse(local) : initialNotifications;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const local = localStorage.getItem("smarthr_user");
    return local ? JSON.parse(local) : null;
  });

  const [theme, setTheme] = useState(() => {
    const local = localStorage.getItem("smarthr_theme");
    return local ? local : "dark"; // Default is dark theme for rich premium visual look
  });

  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [toasts, setToasts] = useState([]);

  // --- Effects to sync state with LocalStorage ---
  useEffect(() => {
    localStorage.setItem("smarthr_employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem("smarthr_leaves", JSON.stringify(leaveRequests));
  }, [leaveRequests]);

  useEffect(() => {
    localStorage.setItem("smarthr_attendance", JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem("smarthr_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("smarthr_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("smarthr_user");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("smarthr_theme", theme);
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // --- Toast helper functions ---
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Authentication Actions ---
  const loginUser = (email, password) => {
    // Admin credentials for premium demo purpose
    if (email === "admin@smarthr.demo" && password === "admin123") {
      const user = {
        name: "Priya Sharma",
        email: "priya.sharma@smarthr.demo",
        role: "HR Administrator",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
      };
      setCurrentUser(user);
      addToast("Successfully logged in as administrator!", "success");
      return true;
    } else {
      addToast("Invalid credentials. Try our demo auto-fill!", "error");
      return false;
    }
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setActiveTab("dashboard");
    addToast("Logged out successfully.", "info");
  };

  // --- Employee Actions ---
  const addEmployee = (employee) => {
    const nextNum = employees.length > 0 
      ? Math.max(...employees.map(e => parseInt(e.id.split("-")[1]))) + 1 
      : 1;
    const formattedId = `EMP-${String(nextNum).padStart(3, "0")}`;
    
    const newEmp = {
      ...employee,
      id: formattedId,
      status: employee.status || "Active",
      avatar: employee.avatar || `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?w=150`
    };

    setEmployees((prev) => [newEmp, ...prev]);
    
    // Add activity notification
    const newNotification = {
      id: `NOT-${Date.now()}`,
      type: "employee",
      title: "New Employee Onboarded",
      message: `${newEmp.fullName} has been successfully added to ${newEmp.department} department.`,
      time: "Just now",
      unread: true
    };
    setNotifications((prev) => [newNotification, ...prev]);
    addToast(`Employee ${newEmp.fullName} added successfully!`, "success");
  };

  const updateEmployee = (id, updatedFields) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...updatedFields } : emp))
    );
    addToast("Employee records updated successfully.", "success");
  };

  const deleteEmployee = (id) => {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;
    
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    
    // Log deletion event
    const newNotification = {
      id: `NOT-${Date.now()}`,
      type: "system",
      title: "Employee Record Removed",
      message: `The employee files for ${emp.fullName} (${emp.id}) were deleted.`,
      time: "Just now",
      unread: true
    };
    setNotifications((prev) => [newNotification, ...prev]);
    addToast(`Successfully removed ${emp.fullName}'s profile.`, "info");
  };

  // --- Leave Actions ---
  const applyLeave = (leave) => {
    const nextNum = leaveRequests.length > 0 
      ? Math.max(...leaveRequests.map(l => parseInt(l.id.split("-")[1]))) + 1 
      : 101;
    const formattedId = `LV-${nextNum}`;
    
    const emp = employees.find(e => e.id === leave.employeeId);
    
    const newLeave = {
      ...leave,
      id: formattedId,
      employeeName: emp ? emp.fullName : "Unknown Employee",
      department: emp ? emp.department : "Engineering",
      status: "Pending",
      appliedDate: new Date().toISOString().split("T")[0]
    };

    setLeaveRequests((prev) => [newLeave, ...prev]);

    // Send notification
    const newNotification = {
      id: `NOT-${Date.now()}`,
      type: "leave",
      title: "New Leave Application",
      message: `${newLeave.employeeName} submitted a ${newLeave.leaveType} request.`,
      time: "Just now",
      unread: true
    };
    setNotifications((prev) => [newNotification, ...prev]);
    addToast(`Leave request submitted for ${newLeave.employeeName}.`, "success");
  };

  const updateLeaveStatus = (leaveId, status) => {
    let leaveItem = null;
    
    setLeaveRequests((prev) =>
      prev.map((req) => {
        if (req.id === leaveId) {
          leaveItem = req;
          return { ...req, status };
        }
        return req;
      })
    );

    if (leaveItem) {
      // If approved, optionally reflect "On Leave" status on employee profile
      if (status === "Approved") {
        setEmployees(prev => 
          prev.map(emp => emp.id === leaveItem.employeeId ? { ...emp, status: "On Leave" } : emp)
        );
      } else if (status === "Rejected") {
        setEmployees(prev => 
          prev.map(emp => (emp.id === leaveItem.employeeId && emp.status === "On Leave") ? { ...emp, status: "Active" } : emp)
        );
      }

      // Add Notification
      const newNotification = {
        id: `NOT-${Date.now()}`,
        type: "leave",
        title: `Leave ${status}`,
        message: `${leaveItem.employeeName}'s ${leaveItem.leaveType} request has been ${status.toLowerCase()} by admin.`,
        time: "Just now",
        unread: true
      };
      setNotifications((prev) => [newNotification, ...prev]);
      
      addToast(
        `Leave request for ${leaveItem.employeeName} was ${status.toLowerCase()}`, 
        status === "Approved" ? "success" : "info"
      );
    }
  };

  // --- Attendance Actions ---
  const markAttendance = (employeeId, status, dateString = "2026-05-22") => {
    setAttendance((prev) => {
      const exists = prev.some((att) => att.employeeId === employeeId && att.date === dateString);
      
      const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const timeIn = status === "Present" ? (dateString === new Date().toISOString().split("T")[0] ? currentTime : "09:00 AM") : "-";

      if (exists) {
        return prev.map((att) =>
          att.employeeId === employeeId && att.date === dateString
            ? { ...att, status, timeIn }
            : att
        );
      } else {
        return [...prev, { employeeId, status, date: dateString, timeIn }];
      }
    });

    const emp = employees.find((e) => e.id === employeeId);
    const empName = emp ? emp.fullName : "Employee";
    addToast(`${empName} marked ${status} for ${dateString}.`, "success");
  };

  // --- Clear unread notifications helper ---
  const clearUnreadNotifications = () => {
    setNotifications((prev) =>
      prev.map((not) => ({ ...not, unread: false }))
    );
  };

  return (
    <HRContext.Provider
      value={{
        employees,
        leaveRequests,
        attendance,
        notifications,
        currentUser,
        theme,
        activeTab,
        searchQuery,
        toasts,
        setEmployees,
        setTheme,
        setActiveTab,
        setSearchQuery,
        addToast,
        removeToast,
        loginUser,
        logoutUser,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        applyLeave,
        updateLeaveStatus,
        markAttendance,
        clearUnreadNotifications
      }}
    >
      {children}
    </HRContext.Provider>
  );
};
