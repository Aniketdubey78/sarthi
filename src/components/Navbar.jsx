import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const worker = [
    t('categories.Mistry'),
    t('categories.labour'),
    t('categories.carpenter'),
    t('categories.electrician'),
    t('categories.plumber')
  ];

  const Handlepage = () => {
    navigate('/login/user');
  };

  // Language change handler
  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <nav className="bg-slate-900 text-white shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* LEFT SIDE */}
          <div className="flex items-center gap-8">
            <div className="group cursor-pointer">
              <h1 className="text-2xl font-black tracking-tighter italic">
                {/* FIX: Use curly braces */}
                {t('brand.first_part')}<span className="text-blue-500 group-hover:text-blue-400 transition-colors"> {t('brand.middle_part')}</span> {t('brand.last_part')}
              </h1>
              <div className="h-0.5 w-0 group-hover:w-full bg-blue-500 transition-all duration-300"></div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium hover:text-blue-400 transition-colors">{t('nav_links.Home')}</a>
              
              <div className="relative group">
                <select className="bg-slate-800 text-white text-sm rounded-lg border-none focus:ring-2 focus:ring-blue-500 py-1.5 px-3 appearance-none cursor-pointer pr-8">
                  <option>{t('categories.all')}</option>
                  {worker.map((s, i) => (
                    <option key={i} className="bg-slate-800 text-white">{s}</option>
                  ))}
                </select>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-blue-400 text-[10px]">▼</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Switcher Dropdown - Integration */}
            <div className="relative flex items-center">
              <select 
                onChange={changeLanguage}
                value={i18n.language}
                className="bg-slate-800/80 hover:bg-slate-700 text-xs font-bold py-2 px-3 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer appearance-none pr-8"
              >
                <option value="en">EN</option>
                <option value="hi">HI</option>
              </select>
              <div className="absolute right-3 pointer-events-none text-blue-400 text-[8px]">▼</div>
            </div>

            {/* User Activity - Hidden on small screens */}
            <div className="hidden lg:flex items-center gap-3 bg-slate-800/50 px-4 py-1.5 rounded-full border border-slate-700">
              <div className="flex flex-col text-[10px] uppercase font-bold tracking-widest text-slate-400">
                <span>Mistry: <span className="text-blue-400">3</span></span>
                <span>Searches: <span className="text-blue-400">5</span></span>
              </div>
            </div>

            <button onClick={Handlepage} className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95 whitespace-nowrap">
              Signup
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="md:hidden flex overflow-x-auto gap-6 px-4 py-3 border-t border-slate-800 bg-slate-900/95 backdrop-blur-md">
        <a href="#" className="text-xs font-bold whitespace-nowrap text-blue-400">{t('nav_links.Home')}</a>
        <a href="#" className="text-xs font-bold whitespace-nowrap text-slate-400">{t('nav_links.My Bookings')}</a>
        <a href="#" className="text-xs font-bold whitespace-nowrap text-slate-400">{t('nav_links.Recent Searches')}</a>
        <a href="#" className="text-xs font-bold whitespace-nowrap text-slate-400">{t('nav_links.Near Me')}</a>
      </div>
    </nav>
  );
};

export default Navbar;
