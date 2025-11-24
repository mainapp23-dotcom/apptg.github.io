import { User, Globe, FileText, HelpCircle, MessageCircle, ChevronRight, Shield, Bell, LogOut } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState(true);

  const username = '@alexstake';
  const telegramId = '123456789';

  return (
    <div className="min-h-screen px-4 pt-4 pb-8 max-w-md mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl flex items-center justify-center shadow-lg">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-slate-800 text-2xl">Settings</h1>
            <p className="text-slate-500 text-sm">Account & Preferences</p>
          </div>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-6 mb-6 shadow-2xl shadow-blue-500/30 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        
        <div className="relative flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border-2 border-white/30">
            <span className="text-white text-2xl">AS</span>
          </div>
          <div className="flex-1">
            <p className="text-white text-xl mb-1">{username}</p>
            <p className="text-white/70 text-sm">Premium Member</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">
                <span className="text-white text-xs">ID: {telegramId}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="mb-6">
        <p className="text-slate-500 text-sm mb-3 px-1">Preferences</p>
        
        <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="p-4 border-b border-slate-200/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center">
                  <Globe className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-slate-800">Language</p>
                  <p className="text-slate-500 text-sm">Choose your language</p>
                </div>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-gradient-to-r from-slate-50 to-blue-50 border border-slate-200 rounded-xl px-4 py-2 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="en">English</option>
                <option value="ru">Русский</option>
              </select>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl flex items-center justify-center">
                  <Bell className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-slate-800">Notifications</p>
                  <p className="text-slate-500 text-sm">Push notifications</p>
                </div>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-14 h-8 rounded-full transition-all ${
                  notifications
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600'
                    : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full shadow-md transition-all ${
                    notifications ? 'ml-7' : 'ml-1'
                  }`}
                ></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="mb-6">
        <p className="text-slate-500 text-sm mb-3 px-1">Support & Legal</p>
        
        <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden">
          <button className="w-full p-4 border-b border-slate-200/50 hover:bg-slate-50/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-slate-800">Terms & Agreements</p>
                  <p className="text-slate-500 text-sm">Legal documents</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </button>

          <button className="w-full p-4 border-b border-slate-200/50 hover:bg-slate-50/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <p className="text-slate-800">Help & Support</p>
                  <p className="text-slate-500 text-sm">FAQ and guides</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </button>

          <button className="w-full p-4 hover:bg-slate-50/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="text-left">
                  <p className="text-slate-800">Admin Contact</p>
                  <p className="text-slate-500 text-sm">Get in touch</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </button>
        </div>
      </div>

      {/* Security Section */}
      <div className="mb-6">
        <p className="text-slate-500 text-sm mb-3 px-1">Security</p>
        
        <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden">
          <button className="w-full p-4 hover:bg-slate-50/50 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-amber-600" />
                </div>
                <div className="text-left">
                  <p className="text-slate-800">Security Settings</p>
                  <p className="text-slate-500 text-sm">Protect your account</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <button className="w-full bg-gradient-to-r from-red-50 to-rose-50 border border-red-200/50 text-red-600 rounded-2xl py-4 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
        <LogOut className="w-5 h-5" />
        <span>Sign Out</span>
      </button>

      {/* App Info */}
      <div className="mt-6 text-center">
        <p className="text-slate-400 text-xs mb-1">TON Staking Platform</p>
        <p className="text-slate-400 text-xs">Version 1.0.0 • Secure & Trusted</p>
      </div>
    </div>
  );
}
