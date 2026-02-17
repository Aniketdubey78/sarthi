import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // 1. Import hook
import welcome2 from '../assets/login.png';

const LandingPage = () => {
  const { t } = useTranslation(); // 2. Initialize t function
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    if (role === 'user') navigate('/user');
    else navigate('/mistry');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Side: Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm">
            {t('landing.hero.badge')}
          </h2>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
            {t('landing.hero.title_welcome')} <span className="text-blue-600">{t('landing.hero.title_brand')}</span> {t('landing.hero.title_rest')}
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t('landing.hero.description')}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => handleRoleSelect('user')} 
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95"
            >
              {t('landing.buttons.find_mistry')}
            </button>
            <button 
              onClick={() => handleRoleSelect('mistry')} 
              className="px-8 py-4 bg-white border-2 border-green-500 text-green-600 hover:bg-green-50 rounded-2xl font-bold transition-all active:scale-95"
            >
              {t('landing.buttons.am_mistry')}
            </button>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
            <img 
              src={welcome2} 
              alt="welcome" 
              className="relative w-full max-w-md drop-shadow-2xl rounded-[2rem]"
            />
          </div>
        </div>
      </div>

      {/* Trust Stats */}
      <div className="bg-slate-900 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-blue-400 text-2xl font-bold">5000+</p>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest">{t('landing.stats.verified_mistry')}</p>
          </div>
          <div>
            <p className="text-blue-400 text-2xl font-bold">10k+</p>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest">{t('landing.stats.projects_done')}</p>
          </div>
          <div>
            <p className="text-blue-400 text-2xl font-bold">24/7</p>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest">{t('landing.stats.support')}</p>
          </div>
          <div>
            <p className="text-blue-400 text-2xl font-bold">{t('landing.stats.safe_text')}</p>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest">{t('landing.stats.daily_payments')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
