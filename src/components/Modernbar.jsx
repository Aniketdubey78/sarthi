import React, { useState } from 'react';
import { Home, LayoutDashboard, Newspaper, Activity, ReceiptText } from 'lucide-react';

const Navbarn = () => {
  const [activeTab, setActiveTab] = useState('home');

  // Navigation Items Configuration
  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={24} />, path: '/' },
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={24} />, path: '/dashboard' },
    { id: 'news', label: 'News & Post', icon: <Newspaper size={24} />, path: '/news' },
    { id: 'activity', label: 'My Activity', icon: <Activity size={24} />, path: '/activity' },
    { id: 'transactions', label: 'All Transactions', icon: <ReceiptText size={24} />, path: '/transactions' },
  ];

  return (
    <>
      {/* --- DESKTOP SIDEBAR (Visible on lg screens and up) --- */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-64 flex-col border-r border-gray-200 bg-white p-4">
        <div className="mb-8 px-4 text-2xl font-bold text-blue-600">MyLogo</div>
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 ${
                activeTab === item.id 
                ? 'bg-blue-50 text-blue-600 font-semibold' 
                : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {item.icon}
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* --- MOBILE BOTTOM BAR (Visible on small/medium screens) --- */}
      <div className="lg:hidden fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white/80 backdrop-blur-md pb-safe">
        <div className="flex items-center justify-around p-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 rounded-lg px-3 py-1 transition-all ${
                activeTab === item.id ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <div className={`transition-transform duration-200 ${activeTab === item.id ? 'scale-110' : ''}`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-medium">{item.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

     
    </>
  );
};

export default Navbarn;
