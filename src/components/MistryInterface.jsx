import React from 'react';
import { useNavigate } from 'react-router-dom';

const MistryDashboard = () => {
  const navigate = useNavigate();
  const handlepage = () => {
    navigate('/login/mistry')
  }
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      
      {/* --- MODERN NAVBAR --- */}
      <nav className="bg-slate-900 text-white px-4 md:px-12 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold tracking-tighter text-blue-400 uppercase">Saarthi</h1>
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#" className="hover:text-blue-400 transition-colors">Home</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Dashboard</a>
            <a href="#" className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Jobs: 5 | Earnings: $500
            </a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-blue-900/20"
            onClick={handlepage}>
            Sign Up
          </button>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-grow p-6 md:p-12 max-w-7xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-slate-800 mb-2">Mistry <span className="text-blue-600">Dashboard</span></h1>
          <p className="text-slate-500 text-lg">Manage your profile, view job requests, and track earnings.</p>
        </div>

        {/* Stats Grid (Visualizing Activity) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="bg-blue-100 p-4 rounded-xl text-2xl">👷</div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Active Jobs</p>
              <h3 className="text-2xl font-black text-slate-800">05</h3>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-xl text-2xl">💰</div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Earnings</p>
              <h3 className="text-2xl font-black text-slate-800">$500.00</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 sm:col-span-2 lg:col-span-1">
            <div className="bg-orange-100 p-4 rounded-xl text-2xl">⭐</div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Avg Rating</p>
              <h3 className="text-2xl font-black text-slate-800">4.8 / 5.0</h3>
            </div>
          </div>
        </div>

        {/* Placeholder for Future Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl h-64 flex items-center justify-center text-slate-400 font-medium">
            Recent Job Requests (Coming Soon)
          </div>
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl h-64 flex items-center justify-center text-slate-400 font-medium">
            Profile Performance Analytics
          </div>
        </div>
      </main>
       

       {/* --- INDUSTRY NEWS & UPDATES SECTION --- */}
<section className="mt-12 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
  <div className="p-6 border-b border-slate-50 bg-gradient-to-r from-blue-50 to-transparent flex justify-between items-center">
    <div>
      <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
        <span className="text-2xl">📰</span> Industry News & Updates
      </h2>
      <p className="text-sm text-slate-500">Apne kaam se judi nayi jankari aur sarkari suvidhaon ki updates.</p>
    </div>
    <button className="text-blue-600 font-bold text-xs uppercase tracking-widest hover:underline">View All News</button>
  </div>

  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
    
    {/* News Item 1: Government Scheme */}
    <div className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200 group">
      <div className="bg-orange-100 text-orange-600 h-12 w-12 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg">
        Govt
      </div>
      <div>
        <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Sarkari Scheme • Feb 2025</span>
        <h4 className="font-bold text-slate-800 mt-1 group-hover:text-blue-600">PMAY-U 2.0 Launch: Mazdooron ko milega ghar banane ka mauka</h4>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          Sarkar ne [PMAY-U 2.0]() ke tahat building aur construction workers ko ghar banane ke liye special subsidy dene ka ailaan kiya hai.
        </p>
      </div>
    </div>

    {/* News Item 2: Technology Update */}
    <div className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200 group">
      <div className="bg-blue-100 text-blue-600 h-12 w-12 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg">
        Tech
      </div>
      <div>
        <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Nayi Technique • 2025</span>
        <h4 className="font-bold text-slate-800 mt-1 group-hover:text-blue-600">Modular Construction ka badhta craze</h4>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          Ab on-site kaam kam aur off-site fabrication zyada ho raha hai. Mistrys ko [Modular aur Prefabricated]() kaam seekhne se 40% zyada kamai ho sakti hai.
        </p>
      </div>
    </div>

    {/* News Item 3: Social Security */}
    <div className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200 group">
      <div className="bg-green-100 text-green-600 h-12 w-12 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg">
        Card
      </div>
      <div>
        <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">E-Shram Update • Jan 2025</span>
        <h4 className="font-bold text-slate-800 mt-1 group-hover:text-blue-600">e-Shram portal par 31 crore workers ka registration</h4>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          [e-Shram card holders]() ko ab Ayushman Bharat se jod diya gaya hai, jisme ₹5 lakh tak ka free ilaaj milega.
        </p>
      </div>
    </div>

    {/* News Item 4: Safety First */}
    <div className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200 group">
      <div className="bg-red-100 text-red-600 h-12 w-12 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg">
        Care
      </div>
      <div>
        <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Safety Rules • New</span>
        <h4 className="font-bold text-slate-800 mt-1 group-hover:text-blue-600">High-Rise Building Safety ke naye niyam</h4>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          Naye [Labor Code 2025]() ke mutabik, employers ko har mistry ko free safety gear aur saal mein ek baar free health check-up dena hoga.
        </p>
      </div>
    </div>

  </div>
</section>




      {/* --- ENHANCED FOOTER --- */}
      <footer className="bg-slate-900 text-slate-400 pt-12 pb-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            {/* Brand Part */}
            <div>
              <h2 className="text-white text-2xl font-bold mb-4 uppercase tracking-tighter">Saarthi</h2>
              <p className="text-sm leading-relaxed">
                Bharat ka sabse bharosemand platform Mistry aur Laborers ke liye. Hum mehnat ko sahi pehchan dilate hain.
              </p>
            </div>
            
            {/* Links Part */}
            <div>
              <h3 className="text-white font-bold mb-4 underline decoration-blue-500 underline-offset-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">How it Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support Center</a></li>
              </ul>
            </div>

            {/* Contact Part */}
            <div>
              <h3 className="text-white font-bold mb-4 underline decoration-blue-500 underline-offset-4">Contact Us</h3>
              <p className="text-sm mb-2">📍 New Delhi, India</p>
              <p className="text-sm mb-2">📧 support@saarthi.com</p>
              <p className="text-sm">📞 +91 98765 43210</p>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} Saarthi Mistry & Labour Helper. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default MistryDashboard;
