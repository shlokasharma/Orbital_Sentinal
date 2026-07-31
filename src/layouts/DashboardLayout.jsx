import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

export default function DashboardLayout() {
  return (
    <div className="h-screen w-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)] overflow-hidden">
      <TopNavbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}