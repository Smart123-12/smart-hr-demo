# 💼 SmartHR - Modern SaaS Employee & Attendance Management Console

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Recharts](https://img.shields.io/badge/Charts_by-Recharts-22b5bf?style=for-the-badge&logo=chart&logoColor=white)](https://recharts.org/)
[![Developer Profile](https://img.shields.io/badge/Developer-Smart123--12-blue?style=for-the-badge&logo=github)](https://github.com/Smart123-12)

**SmartHR** is a state-of-the-art, high-fidelity, and fully responsive administrative SaaS console designed for demonstration and portfolio presentations. The project features clean state orchestration, custom CSS glassmorphism styling, moving ambient vector elements, Outfit typography, and dynamic interactive elements.

Built entirely as a modern client-ready web platform, it includes a robust central Context provider synced with `LocalStorage` to create a realistic, responsive user flow that requires no active backend database configuration to run!

---

## 🌟 Visual Core & Design Aesthetics

- **Rich Modern UI**: Gorgeous custom glassmorphism panels (`backdrop-blur-md`), harmonious slate-dark and white-light tailored color palettes, subtle glowing ambient nodes, and custom thin scrollbars.
- **Micro-Animations**: Physics-based floating particles, bouncing hero banners, active side indicators, and spring-loaded transitions via **Framer Motion**.
- **Responsive Layout**: Adapts perfectly to mobile viewports with collapsible sliding drawer panels and floating trigger icons.

---

## 🛠️ Main Feature Modules

### 1. 🔐 Administrative Authentication
- Custom sign-in UI with interactive glowing fields and secure corporate branding.
- **One-Click Autofill Credentials**: Provides administrative passwords (`admin@smarthr.demo` / `admin123`) instantly for rapid client presentations.

### 2. 📊 High-Fidelity Analytics Dashboard
- Dynamic indicator tiles showing Total Roster Size, Active Check-Ins, Absentees, and Pending Leaves.
- **Recharts Widgets**:
  - *Attendance Trend*: Dual-gradient area chart graphing weekly login metrics.
  - *Department Allocation*: Radial donut chart displaying dynamic staff distributions.
  - *Hiring Growth*: Dynamic bar chart tracking organizational metrics by month.
- Custom Google-style operational efficiency index trackers and real-time activity feeds.

### 3. 👥 Employee Directory (Full CRUD)
- Dynamic search box filtering employees by Name, Email, Position, and Department.
- Modals for adding, editing, or viewing full-fidelity profile cards.
- **Frontend CSV Exporter**: Instantly compile, format, and download the active roster database as a standard Excel-compatible `.csv` file.

### 4. 📅 Attendance Log Tracker
- Daily roster lists containing radial check-in progress meters.
- Responsive button toggles allowing managers to log employees `Present` or `Absent` on the fly, with automated late-arrival tracking.

### 5. ✉️ Time-Off & Leave Management
- Multi-status request rows featuring Casual, Sick, and Paid leave categories.
- Real-time leave submission form with auto-calculated duration dates.
- Interactive **Approve / Reject** buttons that trigger responsive local state notifications and automatically shift employee profile directories.

### 6. ⚙️ System Configurator
- Settings fields to update mock company parameters, timezone offsets, work shift grace periods, and leave limits with instant success toast indicators.

---

## 🚀 Technical Architecture & Libraries

| Dependency | Purpose | Key Utilization |
| :--- | :--- | :--- |
| **React (Vite)** | Frontend Engine | Fast HMR compiling and component architecture |
| **Tailwind CSS v3** | Styling Layer | Modern HSL tailored classes, responsive grids |
| **Framer Motion** | Physics Animations | Spring-loaded modals, toast pop-ups, list entries |
| **Recharts** | Data Visualization | SVGs, Area charts, and donut distributions |
| **Lucide React** | Icons System | Pixel-perfect minimal administrative vector icons |
| **Context API** | State Management | Real-time LocalStorage synchronization and CRUD logic |

---

## 📥 Getting Started & Local Setup

Deploy the application locally in just three quick steps:

### 1. Clone the Repository
```bash
git clone https://github.com/Smart123-12/smart-hr-demo.git
cd smart-hr-demo
```

### 2. Install Project Packages
```bash
npm install
```

### 3. Launch Development Server
```bash
npm run dev
```
*Open the address displayed in your terminal (typically `http://localhost:5173`) in your browser to experience the live dashboard!*

---

## 📂 Project Directory Structure

```
smart-hr-demo/
├── src/
│   ├── assets/          # SVG illustrations and graphics
│   ├── components/      # Reusable UI widgets and modal forms
│   │   ├── AttendanceManager.jsx
│   │   ├── DashboardOverview.jsx
│   │   ├── EmployeeDetailsModal.jsx
│   │   ├── EmployeeList.jsx
│   │   ├── EmployeeModal.jsx
│   │   ├── LeaveManager.jsx
│   │   ├── LeaveRequestModal.jsx
│   │   ├── Navbar.jsx
│   │   ├── SettingsManager.jsx
│   │   ├── Sidebar.jsx
│   │   └── Toast.jsx
│   ├── context/         # Central Context State and Mock Persistence
│   │   └── HRContext.jsx
│   ├── data/            # Pre-populated mock datasets
│   │   └── mockData.js
│   ├── pages/           # Visual templates
│   │   ├── DashboardPage.jsx
│   │   └── LoginPage.jsx
│   ├── App.jsx          # Routing context wrappers
│   ├── index.css        # Tailwind layer, glassmorphism config, custom styles
│   └── main.jsx         # App mounting
├── index.html           # Meta details, Google Fonts links
├── tailwind.config.js   # Tailwind rules & custom HSL values
├── postcss.config.js    # Preprocessor configurations
├── package.json         # Package dependencies
└── README.md            # Master document file
```

---

## 👨‍💻 Created by [Smart123-12](https://github.com/Smart123-12)

If you find this project helpful for showcasing administrative dashboards, please consider leaving a star ⭐ on the repository! You are welcome to explore more interactive dashboards and web tools on my [GitHub Profile](https://github.com/Smart123-12).
