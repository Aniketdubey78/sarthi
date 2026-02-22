import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // 1. Hook import

const MistryDashboard = () => {
  const { t , i18n } = useTranslation(); // 2. Initialize
  const navigate = useNavigate();
  
  const handlepage = () => {
    navigate('/login/mistry')
  }
  const handleLanguageChange = (e) => { s
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      
      {/* --- MODERN NAVBAR --- */}
       <nav className="bg-slate-900 text-white px-4 md:px-12 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
      {/* LEFT SIDE */}
      <div className="flex items-center gap-4 md:gap-8">
        <h1 className="text-xl font-bold tracking-tighter text-blue-400 uppercase">
          Saarthi
        </h1>
        
        <div className="hidden md:flex gap-6 text-sm font-medium items-center">
          <a href="#" className="hover:text-blue-400 transition-colors">{t('dashboard.nav.home')}</a>
          <a href="#" className="hover:text-blue-400 transition-colors">{t('dashboard.nav.dash')}</a>
          
          {/* Stats Bar */}
          <a href="#" className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[12px]">
              {t('dashboard.nav.stats_bar', { jobs: 5, amt: 500 })}
            </span>
          </a>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-2 sm:gap-4">
        
        {/* Language Switcher Dropdown */}
        <div className="relative group">
          <select 
            onChange={handleLanguageChange}
            value={i18n.language}
            className="bg-slate-800 text-white text-[12px] font-bold rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 py-1.5 pl-2 pr-6 appearance-none cursor-pointer hover:bg-slate-700 transition-all"
          >
            <option value="en">EN</option>
            <option value="hi">HI</option>
          </select>
          {/* Custom Arrow Icon */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-blue-400 text-[8px]">
            ▼
          </div>
        </div>

        {/* Signup Button */}
        <button 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-5 py-2 rounded-lg text-xs md:text-sm font-bold transition-all shadow-lg shadow-blue-900/20 active:scale-95 whitespace-nowrap"
          onClick={handlepage}
        >
          {t('dashboard.nav.btn_signup')}
        </button>
      </div>
    </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-grow p-6 md:p-12 max-w-7xl mx-auto w-full">
        
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-slate-800 mb-2">
            {t('dashboard.header.title')} <span className="text-blue-600">{t('dashboard.header.subtitle')}</span>
          </h1>
          <p className="text-slate-500 text-lg">{t('dashboard.header.desc')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="bg-blue-100 p-4 rounded-xl text-2xl">👷</div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{t('dashboard.stats.active_jobs')}</p>
              <h3 className="text-2xl font-black text-slate-800">05</h3>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-xl text-2xl">💰</div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{t('dashboard.stats.total_earnings')}</p>
              <h3 className="text-2xl font-black text-slate-800">$500.00</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 sm:col-span-2 lg:col-span-1">
            <div className="bg-orange-100 p-4 rounded-xl text-2xl">⭐</div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{t('dashboard.stats.avg_rating')}</p>
              <h3 className="text-2xl font-black text-slate-800">4.8 / 5.0</h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl h-64 flex items-center justify-center text-slate-400 font-medium text-center px-4">
            {t('dashboard.stats.coming_soon')}
          </div>
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl h-64 flex items-center justify-center text-slate-400 font-medium text-center px-4">
            {t('dashboard.stats.analytics')}
          </div>
        </div>
      </main>

      {/* --- INDUSTRY NEWS SECTION --- */}
      <section className="mt-12 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden max-w-7xl mx-auto w-full mb-12">
        <div className="p-6 border-b border-slate-50 bg-gradient-to-r from-blue-50 to-transparent flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span className="text-2xl">📰</span> {t('dashboard.news.header_title')}
            </h2>
            <p className="text-sm text-slate-500">{t('dashboard.news.header_desc')}</p>
          </div>
          <button className="text-blue-600 font-bold text-xs uppercase tracking-widest hover:underline">
            {t('dashboard.news.btn_view_all')}
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* News Items mapped from keys */}
          {['item1', 'item2', 'item3', 'item4'].map((itemKey) => (
            <div key={itemKey} className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200 group">
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg 
                ${itemKey === 'item1' ? 'bg-orange-100 text-orange-600' : 
                  itemKey === 'item2' ? 'bg-blue-100 text-blue-600' : 
                  itemKey === 'item3' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {itemKey === 'item1' ? 'Govt' : itemKey === 'item2' ? 'Tech' : itemKey === 'item3' ? 'Card' : 'Care'}
              </div>
              <div>
                <span className={`text-[10px] font-black uppercase tracking-widest 
                  ${itemKey === 'item1' ? 'text-orange-500' : 
                    itemKey === 'item2' ? 'text-blue-500' : 
                    itemKey === 'item3' ? 'text-green-500' : 'text-red-500'}`}>
                  {t(`dashboard.news.items.${itemKey}.tag`)}
                </span>
                <h4 className="font-bold text-slate-800 mt-1 group-hover:text-blue-600">
                  {t(`dashboard.news.items.${itemKey}.title`)}
                </h4>
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                  {t(`dashboard.news.items.${itemKey}.desc`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- ENHANCED FOOTER --- */}
      <footer className="bg-slate-900 text-slate-400 pt-12 pb-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <h2 className="text-white text-2xl font-bold mb-4 uppercase tracking-tighter">Saarthi</h2>
              <p className="text-sm leading-relaxed">{t('dashboard.footer.about')}</p>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4 underline decoration-blue-500 underline-offset-4">{t('dashboard.footer.quick_links')}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">{t('dashboard.footer.links.works')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('dashboard.footer.links.safety')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('dashboard.footer.links.privacy')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('dashboard.footer.links.support')}</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4 underline decoration-blue-500 underline-offset-4">{t('dashboard.footer.contact_us')}</h3>
              <p className="text-sm mb-2">📍 New Delhi, India</p>
              <p className="text-sm mb-2">📧 support@saarthi.com</p>
              <p className="text-sm">📞 +91 98765 43210</p>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} Saarthi Mistry & Labour Helper. {t('dashboard.footer.rights')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MistryDashboard;
