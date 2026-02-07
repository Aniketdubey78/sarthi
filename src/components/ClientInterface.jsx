import  { react,useState } from 'react';
import { Carousel,Button } from "flowbite-react";
import { Label, TextInput } from "flowbite-react";
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/backgroundimage.jpg';
import mistry from "../assets/image_d2486e55.png"
import carpenter from "../assets/image2.png"
import elctrician from "../assets/electrician.png"
import plumber from "../assets/plumber.png"
import painter from "../assets/painter.png"
import welder from "../assets/welder.png"
import roofer from "../assets/Roffer.png"
import hvac_technician from "../assets/HVAC_Technecian.png"
import slider1 from "../assets/couresols1.jpeg";
import slider2 from "../assets/couresols2.jpg";
import slider3 from "../assets/curosols3.jpg"
import Navbar from '../components/Navbar.jsx';
 
const worker = ['Carpenter', 'Mistry', 'Electrician', 'Plumber', 'Painter', 'Welder', 'Roffer', 'HVAC Technician'];
const services = [
  {
    title: "Mistry",
    description: " Our workforce is the backbone of any project. They bring discipline and structural expertise, ensuring every brick and pillar is placed with precision and` ${Shramik Abhiman (Labour Pride)}`.",
    sticker: mistry
  },
  {
    title: "Carpenter",
    description: "From intricate furniture to sturdy frameworks, our carpenters are masters of their craft. They blend traditional techniques with modern designs to transform raw wood into functional art.",
    sticker: carpenter
  },
  {
    title: "Electrician",
    description: "Safety and reliability are our top priorities. Our electricians are Current Kings, trained to handle complex wiring, installations, and repairs with zero compromise on safety standards.",
    sticker: elctrician
  },
  {
    title: "Plumber",
    description: "Our plumbers are the Ustads of flow. They ensure your building's plumbing and drainage systems are flawless, preventing leaks and ensuring long-term durability.",
    sticker: plumber
  },
  {
    title: "Painter",
    description: "We don’t just paint; we protect and beautify. Our painters are artists who provide high-quality finishes, ensuring your walls look vibrant and stay protected for years.",
    sticker: painter
  },
  {
    title: "Welder",
    description: "For strength that lasts, our Super Welders use precision heat and pressure to create bonds that are as strong as their dedication to the job.",
    sticker: welder
  },
  {
    title: "Roofer",
    description: "Our roofers are specialists in protecting your space from the elements. They ensure your structure is leak-proof and weather-resistant from the top down.",
    sticker: roofer
  },
  {
    title: "HAVC Technician",
    description: " Keeping your environment Cool Headed, our technicians are experts in installing and maintaining heating and cooling systems for maximum energy efficiency and comfort.",
    sticker: hvac_technician
  },


];
const newMistry = [
  { 
    id: 101,
    name: 'Mohammed Zahid', 
    location: 'Okhla, Delhi', 
    rating: 4.9, 
    experience: "12 years", 
    profession: "Senior Mistry", 
    specialization: ["RCC Structure", "Brickwork"], 
    dailyRate: 1200,
    isVerified: true,
    available: true,
    projectsCompleted: 240
  },
  { 
    id: 102,
    name: 'Suresh Prajapati', 
    location: 'Andheri, Mumbai', 
    rating: 4.6, 
    experience: "8 years", 
    profession: "Plaster Specialist", 
    specialization: ["Internal Plaster", "Putty Work"], 
    dailyRate: 950,
    isVerified: true,
    available: false,
    projectsCompleted: 115
  },
  { 
    id: 103,
    name: 'Gopal Yadav', 
    location: 'Sector 62, Noida', 
    rating: 4.3, 
    experience: "6 years", 
    profession: "Mistry", 
    specialization: ["Boundary Walls", "Flooring"], 
    dailyRate: 850,
    isVerified: false,
    available: true,
    projectsCompleted: 88
  }
];


const UserHome = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = () => {
    navigate('/search', { state: { location, category, date } });
  };


  return (
    <div>
      {/* Navbar */}
     <Navbar/>

      {/* Banner with Search */}
      <div
        className="text-white p-[50px] text-center h-[350px] bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <h1 className="text-4xl font-bold mb-4">Find Your Local Mistry & Labour</h1>
        <div className="flex justify-center gap-[10px] flex-wrap">
          <div className="p-2 border border-amber-100">
            <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} className="p-[10px] text-white" />
          </div>
          <div className="p-2 border border-amber-100">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="p-[10px] text-white">
              <option className='text-black'>Category</option>
              {worker.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="p-2 border border-amber-100">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="p-[10px] text-white" />
          </div>
          <button onClick={handleSearch} className="p-[10px] bg-white text-[#007bff]">Search</button>
        </div>
      </div>

      {/* Why Connect Card */}
<div className="p-6 md:p-12 flex justify-center items-center">
  <div className="relative group max-w-[650px] w-full p-8 rounded-2xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] text-center overflow-hidden">
    
    
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>

   
    <div className="relative z-10">
      <h2 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight">
        Why Connect <span className="text-blue-600">with Us?</span>
      </h2>
      
      <p className="text-slate-600 leading-relaxed text-lg font-medium">
        Find reliable, <span className="text-slate-900 font-semibold">local mistry and laborers</span> for your home projects. 
        Get matched by location, save time, and ensure <span className="underline decoration-blue-200 decoration-4 underline-offset-4">quality work</span>.
      </p>

      
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-semibold text-slate-500">
        <span className="flex items-center gap-1 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
          📍 Local Experts
        </span>
        <span className="flex items-center gap-1 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
          ⚡ Quick Match
        </span>
        <span className="flex items-center gap-1 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
          ⭐ Verified Work
        </span>
      </div>
    </div>
  </div>
</div>


      {/* Services Section */}
      <div className="p-[20px] max-w-[1200px] mx-auto"> {/* Center karne ke liye max-width aur mx-auto */}
        <h2 className="text-2xl font-semibold mb-6 text-center">Our Services</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[25px]">
          {services.map((service, index) => (
            <div
              key={index}
              className="border border-[#ddd] shadow-lg p-[20px] rounded-[15px] w-full flex flex-col items-center transition-transform hover:scale-105 bg-white"
            >

              <div className="w-[120px] h-[120px] mb-4 flex items-center justify-center">
                <img
                  src={service.sticker}
                  alt={service.title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              <h3 className="font-bold text-lg mb-2 text-[#333]">{service.title}</h3>
              <p className="text-center text-sm text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>


      {/* How It Works */}
       
    
<div className="h-56 sm:h-64 xl:h-80 2xl:h-96 w-full"> 
  <Carousel onSlideChange={(index) => console.log("onSlideChange()", index)}>
    
    
    
      <img 
        src={slider1} 
        alt="1" 
        className="block w-full h-full object-cover" 
      />
    
      <img 
      src={slider2} 
      alt="2" 
      className="block w-full h-full object-cover" 
      />
    
      <img 
      src={slider3} 
      alt="3" 
      className="block w-full h-full object-cover" 
      />
    

  </Carousel>
</div>

    

     {/* Newly Registered Mistry Section */}
<div className="p-6 md:p-10 bg-gray-50">
  <h2 className="text-3xl font-bold mb-8 text-center text-slate-800">
    Newly Registered <span className="text-blue-600">Mistry</span>
  </h2>

  {/* Responsive Grid: mobile (1), tablet (2), desktop (3) */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
    {newMistry.map((m, index) => (
      <div 
        key={index} 
        className="group relative bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      >
        {/* Status Badges */}
        <div className="flex justify-between items-center mb-6">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${m.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            ● {m.available ? "Available" : "Busy"}
          </span>
          <span className="text-sm font-semibold text-blue-600 flex items-center gap-1">
            {m.isVerified ? "✅ Verified" : "⏳ Pending"}
          </span>
        </div>

        {/* Profile Info */}
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors uppercase tracking-tight italic border-b-2 border-blue-100 inline-block pb-1">
            {m.name}
          </h3>
          <p className="text-blue-500 font-medium text-sm mt-1">{m.profession}</p>
        </div>
        
        {/* Details List */}
        <div className="space-y-3 border-t border-slate-50 pt-4">
          <span>  {m.experience} </span>
          <span> {`"📍" ${m.location}`} </span>
          <span>  {`⭐ ${m.rating}`} </span>
          
          {/* Specialization Fix: Checking if it's an array before mapping */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">Specialization</span>
            <div className="flex flex-wrap gap-2 mt-1">
              {Array.isArray(m.specialization) ? m.specialization.map((spec, i) => (
                <span key={i} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-[10px] font-bold">
                  {spec}
                </span>
              )) : <span className="text-slate-700 text-sm">{m.specialization}</span>}
            </div>
          </div>

          <span> {`${m.projectsCompleted || 0}+ Done`} </span>
        </div>

        {/* Action Button */}
        <button className="w-full mt-6 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-slate-200">
          View Profile
        </button>
      </div>
    ))}
  </div>
</div>




      {/* Footer */}
      <footer className=" bg-[#e0e0b8]  text-black  w-full p-[10px]">
        <div class="flex flex-col items-center justify-center min-h-[200px]  p-4 ">
  
            <h1 class="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-yellow-500 drop-shadow-sm hover:scale-105 transition-transform duration-300 cursor-default uppercase">
              Saarthi
              </h1>
  
 
             <p class="mt-2 text-gray-400 tracking-[0.3em] text-xs font-light uppercase">
                 Your Path to Excellence
              </p>
                
      </div>
        <div className="flex">
       <div className="fotter1 p-8 ml-4 flex-1">
        <ul className="">
          <li>Our Story</li>
           <li>News</li>
            <li>Event</li>
             <li>Support</li>
              <li>Donates</li>
        </ul>

       </div>
        <div className="fotter2 p-8 mr-4 flex-1"></div>
             <div className="flex max-w-md flex-col gap-4">
      <div>
        <div className="mb-2 block ">
          <Label htmlFor="small text-black">Small input</Label>
        </div>
        <TextInput id="small" type="text" sizing="sm" className="w-[430px]" />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="base text-black">Base input</Label>
        </div>
        <TextInput id="base" type="text" sizing="md" className="w-[430px] "/>
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="large text-black">Large input</Label>
        </div>
        <TextInput id="large" type="text" sizing="lg" className="w-[430px] h-[75px]"/>
      </div>
      <Button className="text-white p-4 hover:scale(1.1)">Sign up</Button>
    </div>
    </div>
       <div className="text-center"> <p>&copy this is specified mistry finder website </p> </div>
      </footer>
    </div>
  );
};

export default UserHome;
