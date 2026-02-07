import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const worker = ["Mistry", "Labour", "Painter", "Plumber", "Electrician"];
    const navigate = useNavigate();
  const Handlepage = () => {
    navigate('/login/user')
    
  }

  return (
    <nav className="bg-slate-900 text-white shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* LEFT SIDE: Brand & Links */}
          <div className="flex items-center gap-8">
            {/* Saarthi Stylish Brand */}
            <div className="group cursor-pointer">
              <h1 className="text-2xl font-black tracking-tighter italic">
                S<span className="text-blue-500 group-hover:text-blue-400 transition-colors">AAR</span>THI
              </h1>
              <div className="h-0.5 w-0 group-hover:w-full bg-blue-500 transition-all duration-300"></div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium hover:text-blue-400 transition-colors">Home</a>
              
              {/* Styled Categories Dropdown */}
              <div className="relative group">
                <select className="bg-slate-800 text-white text-sm rounded-lg border-none focus:ring-2 focus:ring-blue-500 py-1.5 px-3 appearance-none cursor-pointer pr-8">
                  <option>All Categories</option>
                  {worker.map((s, i) => (
                    <option key={i} className="bg-white text-black">{s}</option>
                  ))}
                </select>
                {/* Custom Arrow for Select */}
                <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-blue-400">
                  ▼
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: User Activity & Action */}
          <div className="flex items-center gap-4">
            {/* User Activity Badge - Desktop Only */}
            <div className="hidden lg:flex items-center gap-3 bg-slate-800/50 px-4 py-1.5 rounded-full border border-slate-700">
              <div className="flex flex-col text-[10px] uppercase font-bold tracking-widest text-slate-400">
                <span>Mistry: <span className="text-blue-400">3</span></span>
                <span>Searches: <span className="text-blue-400">5</span></span>
              </div>
            </div>

            <button onClick={Handlepage} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95">
              Signup
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION (Extra Feature) */}
      <div className="md:hidden flex overflow-x-auto gap-6 px-4 py-3 border-t border-slate-800 bg-slate-900/95 backdrop-blur-md">
        <a href="#" className="text-xs font-bold whitespace-nowrap text-blue-400">Home</a>
        <a href="#" className="text-xs font-bold whitespace-nowrap text-slate-400">My Bookings</a>
        <a href="#" className="text-xs font-bold whitespace-nowrap text-slate-400">Recent Searches</a>
        <a href="#" className="text-xs font-bold whitespace-nowrap text-slate-400">Near Me</a>
      </div>
    </nav>
  );
};

export default Navbar;
