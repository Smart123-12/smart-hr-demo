import React, { useContext } from "react";
import { HRProvider, HRContext } from "./context/HRContext";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

function AppContent() {
  const { currentUser } = useContext(HRContext);

  // Simple and highly effective session routing trigger
  if (!currentUser) {
    return <LoginPage />;
  }

  return <DashboardPage />;
}

export default function App() {
  return (
    <HRProvider>
      <AppContent />
    </HRProvider>
  );
}
