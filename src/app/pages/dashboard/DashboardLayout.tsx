import { Outlet, useLocation, useNavigate } from "react-router";
import { Zap, MonitorPlay, Settings, Library, BarChart3, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Monitor", path: "/dashboard", icon: MonitorPlay },
    { name: "Configure", path: "/dashboard/configure", icon: Settings },
    { name: "Content", path: "/dashboard/content", icon: Library },
  ];

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-[#0a0a0a] border-r border-[#1a1a1a]">
        <div className="p-6 border-b border-[#1a1a1a]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#FF6B00] rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#FF6B00] font-bold">*SCAPE</span>
              <span className="text-white">| PULSE</span>
            </div>
          </div>
          <div className="text-sm text-gray-400">Tech Trivia 2026</div>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    active
                      ? "bg-[#FF6B00] text-white"
                      : "text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-[#1a1a1a]">
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="w-full border-[#2a2a2a] text-white hover:bg-[#1a1a1a]"
          >
            Exit to Onboarding
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a] border-b border-[#1a1a1a]">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FF6B00] rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#FF6B00] font-bold">*SCAPE</span>
              <span className="text-white">| PULSE</span>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-[#1a1a1a] p-4">
            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      active
                        ? "bg-[#FF6B00] text-white"
                        : "text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:pt-0 pt-16">
        <Outlet />
      </main>
    </div>
  );
}