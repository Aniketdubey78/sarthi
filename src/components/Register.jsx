import React, { useState } from 'react';

const MistryRegistration = () => {
  const [rate, setRate] = useState(800);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4 md:p-10 font-sans">
      <div className="bg-white w-full max-w-4xl rounded-[2rem] shadow-2xl shadow-blue-100 flex flex-col md:flex-row overflow-hidden border border-slate-100">
        
        {/* --- LEFT SIDE: Side Info --- */}
        <div className="w-full md:w-1/3 bg-slate-900 p-8 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-black italic tracking-tighter mb-4">
              S<span className="text-blue-500">AAR</span>THI
            </h2>
            <h3 className="text-xl font-bold mb-2">Grow your Business!</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Join 5000+ verified mistrys in India. Ek baar register karein aur roz naye kaam payein.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">✓</div>
              <p className="text-xs font-medium text-slate-300">Daily Payment Guaranteed</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">✓</div>
              <p className="text-xs font-medium text-slate-300">Verified Badge for Trust</p>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-[10px] text-slate-500 uppercase font-bold">Saarthi Partners 2025</p>
          </div>
        </div>

        {/* --- RIGHT SIDE: Registration Form --- */}
        <div className="w-full md:w-2/3 p-8 md:p-12 overflow-y-auto max-h-[90vh]">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Become a Partner</h2>
            <p className="text-slate-500 text-sm">Apni jankari bharein taki log aapko dhund sakein.</p>
          </div>

          <form className="space-y-6">
            {/* Step 1: Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Full Name</label>
                <input type="text" placeholder="e.g. Mohammed Zahid" className="p-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Experience (Years)</label>
                <input type="number" placeholder="e.g. 12" className="p-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>

            {/* Step 2: Location & Profession */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Location (City)</label>
                <input type="text" placeholder="Okhla, Delhi" className="p-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-600 uppercase">Profession</label>
                <select className="p-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>Senior Mistry</option>
                  <option>Helper / Labour</option>
                  <option>Specialist</option>
                </select>
              </div>
            </div>

            {/* Unique Feature: Specialization Chips */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-600 uppercase">Specializations (Select all that apply)</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {["RCC Structure", "Brickwork", "Tiles", "Plaster", "Marble", "Painting"].map((skill) => (
                  <button key={skill} type="button" className="px-4 py-1.5 rounded-full border border-slate-200 text-sm font-medium hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                    + {skill}
                  </button>
                ))}
              </div>
            </div>

            {/* Unique Feature: Daily Rate Slider */}
            <div className="flex flex-col gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-blue-700 uppercase tracking-widest">Expected Daily Rate</label>
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg font-bold">₹{rate}</span>
              </div>
              <input 
                type="range" 
                min="400" 
                max="2500" 
                step="50" 
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] font-bold text-blue-400">
                <span>₹400 (Min)</span>
                <span>₹2500 (Max)</span>
              </div>
            </div>

            {/* Submit Button */}
            <button className="w-full bg-slate-900 hover:bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-slate-200 active:scale-95">
              Complete Registration
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MistryRegistration;
