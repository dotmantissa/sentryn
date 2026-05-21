import { Sidebar } from "../../components/dashboard/Sidebar";
import { Topbar } from "../../components/dashboard/Topbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "row" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", marginLeft: 240 }}>
        <Topbar />
        <div style={{ flex: 1, overflow: "auto", background: "var(--bg)", padding: 32 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
