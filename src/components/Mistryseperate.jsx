import React from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; 

const allWorkers = [
  { id: 101, name: 'Mohammed Zahid', location: 'Okhla, Delhi', rating: 4.9, experience: "12 years", profession: "Mistry", specialization: ["RCC Structure", "Brickwork"], dailyRate: 1200, isVerified: true, available: true, projectsCompleted: 240 },
  { id: 102, name: 'Ramesh Sharma', location: 'Mumbai', rating: 4.7, experience: "8 years", profession: 'Carpenter', specialization: ["Furniture", "Doors"], dailyRate: 900, isVerified: true, available: true, projectsCompleted: 150 },
  { id: 103, name: 'Aslam Khan', location: 'Delhi', rating: 4.8, experience: "10 years", profession: 'Electrician', specialization: ["Wiring", "Repair"], dailyRate: 850, isVerified: true, available: false, projectsCompleted: 310 },
  { id: 104, name: 'Suresh Raina', location: 'Bangalore', rating: 4.5, experience: "5 years", profession: 'Plumber', specialization: ["Pipe Fitting", "Leakage"], dailyRate: 700, isVerified: false, available: true, projectsCompleted: 95 },
  { id: 105, name: 'Vicky Kaushal', location: 'Pune', rating: 4.6, experience: "7 years", profession: 'Painter', specialization: ["Texture", "Wall Art"], dailyRate: 1100, isVerified: true, available: true, projectsCompleted: 120 },
  { id: 106, name: 'Ravi Kumar', location: 'Delhi', rating: 4.3, experience: "15 years", profession: 'Welder', specialization: ["Iron Gate", "Grills"], dailyRate: 1000, isVerified: true, available: true, projectsCompleted: 400 },
  { id: 107, name: 'Sonu Singh', location: 'Noida', rating: 4.2, experience: "4 years", profession: 'Roffer', specialization: ["Tin Shed", "Waterproofing"], dailyRate: 1500, isVerified: false, available: true, projectsCompleted: 60 },
  { id: 108, name: 'Amit Tiwari', location: 'Gurugram', rating: 4.9, experience: "9 years", profession: 'HVAC Technician', specialization: ["AC Repair", "Ducting"], dailyRate: 1300, isVerified: true, available: true, projectsCompleted: 180 },
  { id: 109, name: 'Irfan Pathan', location: 'Ahmedabad', rating: 4.7, experience: "11 years", profession: 'Mistry', specialization: ["Tiles", "Marble"], dailyRate: 1150, isVerified: true, available: false, projectsCompleted: 220 },
  { id: 110, name: 'Deepak Punia', location: 'Chandigarh', rating: 4.4, experience: "6 years", profession: 'Electrician', specialization: ["Panel Board"], dailyRate: 950, isVerified: true, available: true, projectsCompleted: 110 },
  { id: 111, name: 'Harish Rawat', location: 'Dehradun', rating: 4.1, experience: "3 years", profession: 'Plumber', specialization: ["Tap Repair"], dailyRate: 500, isVerified: false, available: true, projectsCompleted: 45 },
  { id: 112, name: 'Zaid Ali', location: 'Lucknow', rating: 4.8, experience: "14 years", profession: 'Painter', specialization: ["Exterior Paint"], dailyRate: 1250, isVerified: true, available: true, projectsCompleted: 350 },
  { id: 113, name: 'Pankaj Yadav', location: 'Jaipur', rating: 4.6, experience: "8 years", profession: 'Welder', specialization: ["Steel Work"], dailyRate: 1050, isVerified: true, available: true, projectsCompleted: 140 },
  { id: 114, name: 'Karan Mehra', location: 'Indore', rating: 4.5, experience: "10 years", profession: 'Carpenter', specialization: ["Modular Kitchen"], dailyRate: 1400, isVerified: true, available: false, projectsCompleted: 200 },
  { id: 115, name: 'Rahul Dev', location: 'Patna', rating: 4.3, experience: "12 years", profession: 'Mistry', specialization: ["Plaster", "Foundation"], dailyRate: 1000, isVerified: true, available: true, projectsCompleted: 280 },
];

const SearchResults = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { location: searchLoc, category } = location.state || {};

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Header Section */}
      <div className="bg-slate-900 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-4 uppercase">
            {t('search.header.title_find')} <span className="text-blue-500">{t('search.header.title_expert')}</span> {t('search.header.title_partner')}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-slate-400 font-medium">
            <span className="bg-slate-800 px-4 py-1.5 rounded-full border border-slate-700">
               📍 {searchLoc || t('search.header.all_india')}
            </span>
            <span className="bg-slate-800 px-4 py-1.5 rounded-full border border-slate-700">
               🛠️ {category || t('search.header.all_categories')}
            </span>
            <span className="text-blue-400 font-bold ml-2">
               {t('search.header.available_experts', { count: allWorkers.length })}
            </span>
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <div className="max-w-7xl mx-auto p-6 md:p-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {allWorkers.map((m) => (
            <div key={m.id} className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-slate-200 border border-slate-100 group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              
              <div className="p-6 pb-0 flex justify-between items-start">
                <div className="bg-blue-50 p-3 rounded-2xl text-2xl">
                    {m.profession === 'Mistry' ? '🏗️' : m.profession === 'Carpenter' ? '🪑' : m.profession === 'Electrician' ? '⚡' : m.profession === 'Plumber' ? '🚰' : m.profession === 'Painter' ? '🎨' : m.profession === 'Welder' ? '👨‍🏭' : m.profession === 'Roffer' ? '🏠' : '❄️'}
                </div>
                {m.isVerified && (
                  <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1">
                    ✓ {t('search.card.verified')}
                  </span>
                )}
              </div>

              <div className="p-6 pt-4">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-xl font-bold text-slate-800 truncate">{m.name}</h3>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                    <span className="text-yellow-500 text-xs">⭐</span>
                    <span className="text-xs font-bold text-slate-700">{m.rating}</span>
                  </div>
                </div>
                
                {/* Profession Translation */}
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-3">
                    {t(`search.professions.${m.profession}`)}
                </p>
                
                <div className="space-y-2 text-sm text-slate-500 mb-4">
                  <div className="flex items-center gap-2">📍 <span>{m.location}</span></div>
                  <div className="flex items-center gap-2">💼 <span>{m.experience} {t('search.card.exp')}</span></div>
                  <div className="flex items-center gap-2">🏗️ <span>{m.projectsCompleted}+ {t('search.card.projects')}</span></div>
                </div>

                {/* Specialization Translation */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {m.specialization.map((spec, i) => (
                    <span key={i} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-md italic">
                        #{t(`search.specializations.${spec}`)}
                    </span>
                  ))}
                </div>

                <div className="border-t border-slate-50 pt-5 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{t('search.card.rate_label')}</p>
                    <p className="text-lg font-black text-slate-900">₹{m.dailyRate}</p>
                  </div>
                  <button 
                    disabled={!m.available}
                    className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all active:scale-95 shadow-lg ${m.available ? 'bg-slate-900 text-white hover:bg-blue-600 shadow-slate-200' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                  >
                    {m.available ? t('search.card.btn_contact') : t('search.card.btn_busy')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
