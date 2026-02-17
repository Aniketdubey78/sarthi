import React, { useState } from 'react';
import { Carousel } from "flowbite-react";
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // Hook Import
import backgroundImage from '../assets/backgroundimage.jpg';
import Navbar from '../components/Navbar.jsx';

// Icons/Images import same rahenge...
import mistry from "../assets/image_d2486e55.png";
import carpenter from "../assets/image2.png";
import elctrician from "../assets/electrician.png";
import plumber from "../assets/plumber.png";
import painter from "../assets/painter.png";
import welder from "../assets/welder.png";
import roofer from "../assets/Roffer.png";
import hvac_technician from "../assets/HVAC_Technecian.png";
import slider1 from "../assets/couresols1.jpeg";
import slider2 from "../assets/couresols2.jpg";
import slider3 from "../assets/curosols3.jpg";

const UserHome = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  const workerTypes = ['Carpenter', 'Mistry', 'Electrician', 'Plumber', 'Painter', 'Welder', 'Roffer', 'HVAC Technician'];

  const servicesData = [
    { id: 'mistry', sticker: mistry },
    { id: 'carpenter', sticker: carpenter },
    { id: 'electrician', sticker: elctrician },
    { id: 'plumber', sticker: plumber },
    { id: 'painter', sticker: painter },
    { id: 'welder', sticker: welder },
    { id: 'roofer', sticker: roofer },
    { id: 'hvac', sticker: hvac_technician }
  ];

  const newMistry = [
    { id: 101, name: 'Mohammed Zahid', location: 'Okhla, Delhi', rating: 4.9, experience: "12 years", profession: "Senior Mistry", specialization: ["RCC Structure", "Brickwork"], dailyRate: 1200, isVerified: true, available: true, projectsCompleted: 240 },
    { id: 102, name: 'Suresh Prajapati', location: 'Andheri, Mumbai', rating: 4.6, experience: "8 years", profession: "Plaster Specialist", specialization: ["Internal Plaster", "Putty Work"], dailyRate: 950, isVerified: true, available: false, projectsCompleted: 115 },
    { id: 103, name: 'Gopal Yadav', location: 'Sector 62, Noida', rating: 4.3, experience: "6 years", profession: "Mistry", specialization: ["Boundary Walls", "Flooring"], dailyRate: 850, isVerified: false, available: true, projectsCompleted: 88 }
  ];

  const handleSearch = () => {
    navigate('/search', { state: { location, category, date } });
  };

  return (
    <div>
      <Navbar />

      {/* Banner */}
      <div className="relative text-white min-h-[450px] md:h-[500px] flex flex-col items-center justify-center bg-cover bg-center px-6" style={{ backgroundImage: `url(${backgroundImage})` }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 w-full max-w-4xl text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight drop-shadow-lg">
            {t('home.banner.title')} <span className="text-amber-400">{t('home.banner.subtitle')}</span>
          </h1>

          <div className="bg-white/10 backdrop-blur-md p-4 md:p-2 rounded-2xl md:rounded-full border border-white/20 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="flex items-center bg-white/20 rounded-xl md:rounded-full px-4 py-1 border border-transparent focus-within:border-amber-400 transition-all">
                <span className="text-amber-300 mr-2">📍</span>
                <input type="text" placeholder={t('home.banner.placeholder_loc')} value={location} onChange={(e) => setLocation(e.target.value)} className="bg-transparent w-full p-2 outline-none placeholder:text-gray-200 text-sm md:text-base" />
              </div>

              <div className="flex items-center bg-white/20 rounded-xl md:rounded-full px-4 py-1 border border-transparent focus-within:border-amber-400 transition-all">
                <span className="text-amber-300 mr-2">🏗️</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="bg-transparent w-full p-2 outline-none text-white text-sm md:text-base cursor-pointer">
                  <option className='text-black'>{t('home.banner.placeholder_cat')}</option>
                  {workerTypes.map((s) => <option key={s} className="text-black">{t(`search.professions.${s}`)}</option>)}
                </select>
              </div>

              <div className="flex items-center bg-white/20 rounded-xl md:rounded-full px-4 py-1 border border-transparent focus-within:border-amber-400 transition-all">
                <span className="text-amber-300 mr-2">📅</span>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-transparent w-full p-2 outline-none text-white text-sm md:text-base [color-scheme:dark]" />
              </div>

              <button onClick={handleSearch} className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 md:py-2 px-8 rounded-xl md:rounded-full transform transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2">
                <span>{t('home.banner.btn_search')}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Why Connect Card */}
      <div className="p-6 md:p-12 flex justify-center items-center">
        <div className="relative group max-w-[650px] w-full p-8 rounded-2xl bg-white border border-slate-100 shadow-sm text-center overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            {t('home.why_connect.title')} <span className="text-blue-600">{t('home.why_connect.title_highlight')}</span>
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg font-medium">{t('home.why_connect.desc')}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-semibold text-slate-500">
            <span className="bg-slate-50 px-3 py-1 rounded-full border border-slate-100">📍 {t('home.why_connect.feat_local')}</span>
            <span className="bg-slate-50 px-3 py-1 rounded-full border border-slate-100">⚡ {t('home.why_connect.feat_quick')}</span>
            <span className="bg-slate-50 px-3 py-1 rounded-full border border-slate-100">⭐ {t('home.why_connect.feat_verified')}</span>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="p-[20px] max-w-[1200px] mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-center">{t('home.services.title')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[25px]">
          {servicesData.map((service, index) => (
            <div key={index} className="border border-[#ddd] shadow-lg p-[20px] rounded-[15px] flex flex-col items-center transition-transform hover:scale-105 bg-white">
              <div className="w-[120px] h-[120px] mb-4 flex items-center justify-center">
                <img src={service.sticker} alt={service.id} className="max-w-full max-h-full object-contain" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#333]">{t(`home.services.items.${service.id}.title`)}</h3>
              <p className="text-center text-sm text-gray-600 leading-relaxed">{t(`home.services.items.${service.id}.desc`)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel */}
      <div className="h-56 sm:h-64 xl:h-80 2xl:h-96 w-full my-12">
        <Carousel>
          <img src={slider1} alt="1" className="block w-full h-full object-cover" />
          <img src={slider2} alt="2" className="block w-full h-full object-cover" />
          <img src={slider3} alt="3" className="block w-full h-full object-cover" />
        </Carousel>
      </div>

      {/* Newly Registered Mistry */}
      <div className="p-6 md:p-10 bg-gray-50">
        <h2 className="text-3xl font-bold mb-8 text-center text-slate-800">
          {t('home.new_mistry.title')} <span className="text-blue-600">{t('home.new_mistry.subtitle')}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {newMistry.map((m, index) => (
            <div key={index} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex justify-between items-center mb-6">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${m.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  ● {m.available ? t('home.new_mistry.status_available') : t('home.new_mistry.status_busy')}
                </span>
                <span className="text-sm font-semibold text-blue-600 flex items-center gap-1">
                  {m.isVerified ? `✅ ${t('home.new_mistry.badge_verified')}` : `⏳ ${t('home.new_mistry.badge_pending')}`}
                </span>
              </div>
              <div className="text-center mb-6 border-b-2 border-blue-100 pb-2">
                <h3 className="text-xl font-bold text-slate-800 uppercase italic">{m.name}</h3>
                <p className="text-blue-500 font-medium text-sm mt-1">{t(`search.professions.${m.profession}`, {defaultValue: m.profession})}</p>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span>💼 {m.experience}</span><span>📍 {m.location}</span></div>
                <div className="flex justify-between"><span>⭐ {m.rating}</span><span>🏗️ {m.projectsCompleted}+ {t('home.new_mistry.done_text')}</span></div>
                <div className="flex flex-col gap-1 mt-2">
                  <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">{t('home.new_mistry.label_specialization')}</span>
                  <div className="flex flex-wrap gap-2">
                    {m.specialization.map((spec, i) => <span key={i} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-[10px] font-bold">{t(`search.specializations.${spec}`, {defaultValue: spec})}</span>)}
                  </div>
                </div>
              </div>
              <button className="w-full mt-6 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors">{t('home.new_mistry.btn_view')}</button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#fdfdf3] border-t border-amber-100 text-gray-800 w-full pt-12 pb-6 mt-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-center mb-12">
            <h1 className="text-6xl md:text-8xl font-black text-amber-500 uppercase">Saarthi</h1>
            <p className="mt-3 text-amber-700/60 tracking-[0.4em] text-[10px] md:text-xs font-medium uppercase">{t('home.footer.tagline')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div>
              <h3 className="text-amber-600 font-bold mb-4 uppercase tracking-widest text-sm">{t('home.footer.col_company')}</h3>
              <ul className="space-y-3 font-medium">
                {['story', 'news', 'event', 'support', 'donates'].map((key) => (
                  <li key={key} className="hover:text-amber-500 transition-colors cursor-pointer flex items-center gap-2 group">
                    <span className="h-[2px] w-0 bg-amber-400 group-hover:w-3 transition-all"></span>{t(`home.footer.links.${key}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden lg:block"></div>
            <div className="flex flex-col gap-4">
              <h3 className="text-amber-600 font-bold mb-2 uppercase tracking-widest text-sm">{t('home.footer.contact.title')}</h3>
              <div className="space-y-4">
                <input type="text" placeholder={t('home.footer.contact.name_ph')} className="w-full bg-white border border-amber-100 p-3 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none" />
                <input type="email" placeholder={t('home.footer.contact.email_ph')} className="w-full bg-white border border-amber-100 p-3 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none" />
                <textarea rows="3" placeholder={t('home.footer.contact.msg_ph')} className="w-full bg-white border border-amber-100 p-3 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none resize-none"></textarea>
                <button className="w-full bg-amber-500 hover:bg-black text-white font-bold py-3 rounded-xl transition-all">{t('home.footer.contact.btn_signup')}</button>
              </div>
            </div>
          </div>
          <div className="border-t border-amber-100 pt-8 mt-8 text-center">
            <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} <span className="font-bold text-amber-600">Saarthi</span> - {t('home.footer.rights')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserHome;
