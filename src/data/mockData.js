// SmartHR mock data for demonstration purposes

export const initialEmployees = [
  {
    id: "EMP-001",
    fullName: "Arjun Mehta",
    email: "arjun.mehta@smarthr.demo",
    phone: "+91 98765 43210",
    department: "Engineering",
    position: "Lead Frontend Engineer",
    salary: 125000,
    joiningDate: "2023-03-15",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
  },
  {
    id: "EMP-002",
    fullName: "Priya Sharma",
    email: "priya.sharma@smarthr.demo",
    phone: "+91 98765 43211",
    department: "Human Resources",
    position: "HR Manager",
    salary: 85000,
    joiningDate: "2022-06-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
  },
  {
    id: "EMP-003",
    fullName: "Rohan Das",
    email: "rohan.das@smarthr.demo",
    phone: "+91 98765 43212",
    department: "Engineering",
    position: "Senior Backend Developer",
    salary: 110000,
    joiningDate: "2023-01-10",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
  },
  {
    id: "EMP-004",
    fullName: "Sneha Reddy",
    email: "sneha.reddy@smarthr.demo",
    phone: "+91 98765 43213",
    department: "Design",
    position: "UI/UX Designer",
    salary: 75000,
    joiningDate: "2024-02-18",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
  },
  {
    id: "EMP-005",
    fullName: "Vikram Malhotra",
    email: "vikram.m@smarthr.demo",
    phone: "+91 98765 43214",
    department: "Marketing",
    position: "Digital Marketing Specialist",
    salary: 70000,
    joiningDate: "2023-11-05",
    status: "On Leave",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150"
  },
  {
    id: "EMP-006",
    fullName: "Ananya Iyer",
    email: "ananya.iyer@smarthr.demo",
    phone: "+91 98765 43215",
    department: "Sales",
    position: "Account Executive",
    salary: 65000,
    joiningDate: "2024-01-15",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
  },
  {
    id: "EMP-007",
    fullName: "Kabir Verma",
    email: "kabir.v@smarthr.demo",
    phone: "+91 98765 43216",
    department: "Engineering",
    position: "DevOps Engineer",
    salary: 105000,
    joiningDate: "2023-08-22",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150"
  },
  {
    id: "EMP-008",
    fullName: "Neha Kapoor",
    email: "neha.k@smarthr.demo",
    phone: "+91 98765 43217",
    department: "Human Resources",
    position: "HR Recruiter",
    salary: 55000,
    joiningDate: "2024-03-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150"
  },
  {
    id: "EMP-009",
    fullName: "Amit Patel",
    email: "amit.patel@smarthr.demo",
    phone: "+91 98765 43218",
    department: "Sales",
    position: "Sales Manager",
    salary: 95000,
    joiningDate: "2022-04-12",
    status: "Suspended",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
  },
  {
    id: "EMP-010",
    fullName: "Kriti Sen",
    email: "kriti.sen@smarthr.demo",
    phone: "+91 98765 43219",
    department: "Design",
    position: "Senior Illustrator",
    salary: 82000,
    joiningDate: "2023-05-18",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150"
  },
  {
    id: "EMP-011",
    fullName: "Aditya Roy",
    email: "aditya.roy@smarthr.demo",
    phone: "+91 98765 43220",
    department: "Marketing",
    position: "SEO Lead",
    salary: 78000,
    joiningDate: "2023-10-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150"
  },
  {
    id: "EMP-012",
    fullName: "Meera Nair",
    email: "meera.nair@smarthr.demo",
    phone: "+91 98765 43221",
    department: "Engineering",
    position: "QA Automation Engineer",
    salary: 80000,
    joiningDate: "2023-12-10",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"
  }
];

export const initialLeaves = [
  {
    id: "LV-101",
    employeeId: "EMP-005",
    employeeName: "Vikram Malhotra",
    department: "Marketing",
    leaveType: "Sick Leave",
    startDate: "2026-05-20",
    endDate: "2026-05-25",
    days: 5,
    reason: "Severe viral fever and advised absolute bed rest by doctor.",
    status: "Approved",
    appliedDate: "2026-05-19"
  },
  {
    id: "LV-102",
    employeeId: "EMP-004",
    employeeName: "Sneha Reddy",
    department: "Design",
    leaveType: "Casual Leave",
    startDate: "2026-05-24",
    endDate: "2026-05-26",
    days: 2,
    reason: "Attending cousin's wedding ceremony in Bangalore.",
    status: "Pending",
    appliedDate: "2026-05-21"
  },
  {
    id: "LV-103",
    employeeId: "EMP-001",
    employeeName: "Arjun Mehta",
    department: "Engineering",
    leaveType: "Paid Leave",
    startDate: "2026-06-10",
    endDate: "2026-06-15",
    days: 5,
    reason: "Annual family trip planned since long time.",
    status: "Pending",
    appliedDate: "2026-05-22"
  },
  {
    id: "LV-104",
    employeeId: "EMP-008",
    employeeName: "Neha Kapoor",
    department: "Human Resources",
    leaveType: "Sick Leave",
    startDate: "2026-05-15",
    endDate: "2026-05-16",
    days: 1,
    reason: "Dental checkup and minor procedure.",
    status: "Approved",
    appliedDate: "2026-05-14"
  },
  {
    id: "LV-105",
    employeeId: "EMP-003",
    employeeName: "Rohan Das",
    department: "Engineering",
    leaveType: "Casual Leave",
    startDate: "2026-05-10",
    endDate: "2026-05-11",
    days: 1,
    reason: "Personal work at home.",
    status: "Rejected",
    appliedDate: "2026-05-09"
  }
];

export const initialAttendance = [
  // Today's records (May 22, 2026)
  { employeeId: "EMP-001", status: "Present", date: "2026-05-22", timeIn: "09:05 AM" },
  { employeeId: "EMP-002", status: "Present", date: "2026-05-22", timeIn: "08:50 AM" },
  { employeeId: "EMP-003", status: "Present", date: "2026-05-22", timeIn: "09:12 AM" },
  { employeeId: "EMP-004", status: "Present", date: "2026-05-22", timeIn: "09:00 AM" },
  { employeeId: "EMP-005", status: "Absent", date: "2026-05-22", timeIn: "-" }, // On leave approved
  { employeeId: "EMP-006", status: "Present", date: "2026-05-22", timeIn: "09:30 AM" }, // Late
  { employeeId: "EMP-007", status: "Present", date: "2026-05-22", timeIn: "08:55 AM" },
  { employeeId: "EMP-008", status: "Present", date: "2026-05-22", timeIn: "09:02 AM" },
  { employeeId: "EMP-009", status: "Absent", date: "2026-05-22", timeIn: "-" }, // Suspended
  { employeeId: "EMP-010", status: "Present", date: "2026-05-22", timeIn: "09:08 AM" },
  { employeeId: "EMP-011", status: "Present", date: "2026-05-22", timeIn: "09:01 AM" },
  { employeeId: "EMP-012", status: "Present", date: "2026-05-22", timeIn: "08:45 AM" },

  // Yesterday's records (May 21, 2026)
  { employeeId: "EMP-001", status: "Present", date: "2026-05-21", timeIn: "08:58 AM" },
  { employeeId: "EMP-002", status: "Present", date: "2026-05-21", timeIn: "08:48 AM" },
  { employeeId: "EMP-003", status: "Present", date: "2026-05-21", timeIn: "09:15 AM" },
  { employeeId: "EMP-004", status: "Present", date: "2026-05-21", timeIn: "08:59 AM" },
  { employeeId: "EMP-005", status: "Absent", date: "2026-05-21", timeIn: "-" },
  { employeeId: "EMP-006", status: "Present", date: "2026-05-21", timeIn: "09:10 AM" },
  { employeeId: "EMP-007", status: "Present", date: "2026-05-21", timeIn: "09:00 AM" },
  { employeeId: "EMP-008", status: "Present", date: "2026-05-21", timeIn: "08:52 AM" },
  { employeeId: "EMP-009", status: "Absent", date: "2026-05-21", timeIn: "-" },
  { employeeId: "EMP-010", status: "Present", date: "2026-05-21", timeIn: "09:02 AM" },
  { employeeId: "EMP-011", status: "Present", date: "2026-05-21", timeIn: "09:05 AM" },
  { employeeId: "EMP-012", status: "Present", date: "2026-05-21", timeIn: "08:50 AM" }
];

export const initialNotifications = [
  {
    id: "NOT-001",
    type: "leave",
    title: "New Leave Application",
    message: "Arjun Mehta has applied for Paid Leave from June 10 to June 15.",
    time: "2 hours ago",
    unread: true
  },
  {
    id: "NOT-002",
    type: "system",
    title: "Monthly Payroll Generated",
    message: "Payroll draft for the month of May 2026 has been successfully generated.",
    time: "5 hours ago",
    unread: true
  },
  {
    id: "NOT-003",
    type: "leave",
    title: "Leave Approved",
    message: "Vikram Malhotra's Sick Leave request was approved by PRIYA SHARMA.",
    time: "1 day ago",
    unread: false
  },
  {
    id: "NOT-004",
    type: "employee",
    title: "New Employee Onboarded",
    message: "Neha Kapoor joined the HR department as HR Recruiter.",
    time: "3 days ago",
    unread: false
  }
];

export const upcomingHolidays = [
  { id: "HOL-001", name: "Buddha Purnima", date: "2026-05-26", type: "Gazetted" },
  { id: "HOL-002", name: "Eid al-Adha", date: "2026-06-06", type: "Restricted" },
  { id: "HOL-003", name: "Independence Day", date: "2026-08-15", type: "National" },
  { id: "HOL-004", name: "Gandhi Jayanti", date: "2026-10-02", type: "National" },
  { id: "HOL-005", name: "Diwali", date: "2026-11-08", type: "Gazetted" }
];

// Rich datasets for Google-analytics visual styling
export const mockAttendanceTrend = [
  { name: "Mon", Present: 10, Late: 1, Absent: 1 },
  { name: "Tue", Present: 9, Late: 2, Absent: 1 },
  { name: "Wed", Present: 11, Late: 0, Absent: 1 },
  { name: "Thu", Present: 10, Late: 1, Absent: 1 },
  { name: "Fri", Present: 10, Late: 1, Absent: 1 }
];

export const mockDepartmentDistribution = [
  { name: "Engineering", value: 4, color: "#3b82f6" },
  { name: "Human Resources", value: 2, color: "#6366f1" },
  { name: "Design", value: 2, color: "#06b6d4" },
  { name: "Marketing", value: 2, color: "#10b981" },
  { name: "Sales", value: 2, color: "#f59e0b" }
];

export const mockEmployeeGrowth = [
  { month: "Jan", Count: 6 },
  { month: "Feb", Count: 7 },
  { month: "Mar", Count: 9 },
  { month: "Apr", Count: 10 },
  { month: "May", Count: 12 }
];

export const mockEmployeeActivity = [
  { name: "Arjun Mehta", action: "Marked attendance", details: "09:05 AM", date: "Today" },
  { name: "Priya Sharma", action: "Approved leave request for Vikram Malhotra", details: "Sick Leave", date: "Yesterday" },
  { name: "Sneha Reddy", action: "Applied for leave", details: "Casual Leave", date: "Yesterday" },
  { name: "Ananya Iyer", action: "Updated profile details", details: "Phone Number", date: "2 days ago" }
];
