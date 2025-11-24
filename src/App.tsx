import { useState } from "react";
import {
  Home,
  TrendingUp,
  Users,
  Settings,
} from "lucide-react";
import Dashboard from "./components/Dashboard";
import Leaderboard from "./components/Leaderboard";
import Referral from "./components/Referral";
import SettingsPage from "./components/SettingsPage";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;
      case "leaderboard":
        return <Leaderboard />;
      case "referral":
        return <Referral />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Main Content */}
      <div className="pb-24">{renderPage()}</div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-200/50 shadow-lg">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            <button
              onClick={() => setActivePage("dashboard")}
              className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
                activePage === "dashboard"
                  ? "text-blue-600 bg-blue-50/50"
                  : "text-slate-500"
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-xs">Home</span>
            </button>

            <button
              onClick={() => setActivePage("leaderboard")}
              className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
                activePage === "leaderboard"
                  ? "text-blue-600 bg-blue-50/50"
                  : "text-slate-500"
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs">Ranking</span>
            </button>

            <button
              onClick={() => setActivePage("referral")}
              className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
                activePage === "referral"
                  ? "text-blue-600 bg-blue-50/50"
                  : "text-slate-500"
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="text-xs">Referral</span>
            </button>

            <button
              onClick={() => setActivePage("settings")}
              className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
                activePage === "settings"
                  ? "text-blue-600 bg-blue-50/50"
                  : "text-slate-500"
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="text-xs">Settings</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}