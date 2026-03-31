import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  Calendar,
  Brain,
  Briefcase,
  Newspaper,
  Settings,
  GraduationCap,
} from "lucide-react";

const navItems = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/" },
  { title: "Performance", icon: TrendingUp, path: "/performance" },
  { title: "Schedule", icon: Calendar, path: "/schedule" },
  { title: "AI Analytics", icon: Brain, path: "/ai-analytics" },
  { title: "Portfolio", icon: Briefcase, path: "/portfolio" },
  { title: "News Feed", icon: Newspaper, path: "/news" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

const roleItems = [
  { title: "Student", path: "/", emoji: "👨‍🎓" },
  { title: "Teacher", path: "/teacher", emoji: "👨‍🏫" },
  { title: "Parent", path: "/parent", emoji: "👨‍👩‍👦" },
  { title: "Admin", path: "/admin", emoji: "🛡" },
  { title: "Kiosk", path: "/kiosk", emoji: "📺" },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border flex flex-col z-30">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-foreground tracking-tight">Aqbobek Lyceum</h1>
          <p className="text-[11px] text-muted-foreground">Management System</p>
        </div>
      </div>

      {/* Role Switcher */}
      <div className="px-4 mb-2">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
          Dashboards
        </p>
        <div className="space-y-0.5">
          {roleItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={
                location.pathname === item.path
                  ? "nav-item-active"
                  : "nav-item"
              }
            >
              <span className="text-base">{item.emoji}</span>
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Nav Items */}
      <div className="px-4 mt-4 flex-1">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
          Navigation
        </p>
        <nav className="space-y-0.5">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="nav-item"
            >
              <item.icon className="w-4 h-4" />
              <span>{item.title}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <p className="text-[11px] text-muted-foreground text-center">© 2026 Aqbobek Lyceum</p>
      </div>
    </aside>
  );
}
