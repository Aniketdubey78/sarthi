import React from "react";
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import welcome1 from '../assets/login.png'
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next"; // 1. Hook import

function Loginform() {
  const { t } = useTranslation(); // 2. Initialize
  const navigate = useNavigate();
  const { type } = useParams();

  const Handlepage = (e) => {
    e.preventDefault(); // Link behavior prevent karne ke liye
    if (type === 'mistry') {
      navigate('/register')
    } else {
      navigate('/clientregister')
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-slate-50">
      
      {/* --- LEFT SIDE: Branding & Visual --- */}
      <div className="w-full md:w-1/2 bg-slate-900 flex flex-col justify-center items-center p-8 md:p-16 text-center text-white relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 italic">
            {t('login.left_side.welcome')} <span className="text-blue-500">{t('login.left_side.again')}</span>
          </h1>
          
          <div className="mb-8 transform hover:scale-105 transition-transform duration-500">
            <img 
              src={welcome1}
              alt="Mistry Illustration" 
              className="w-64 h-64 mx-auto drop-shadow-2xl"
            />
          </div>

          <p className="text-slate-400 text-lg font-medium leading-relaxed italic">
            {t('login.left_side.slogan', { 
                worker: t('login.left_side.worker_text'), 
                home: t('login.left_side.home_text') 
            })}
          </p>
        </div>
      </div>

      {/* --- RIGHT SIDE: Login Form --- */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12 bg-white">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-800">{t('login.form.title')}</h2>
            <p className="text-slate-500 mt-2">{t('login.form.subtitle')}</p>
          </div>

          <form className="flex flex-col gap-5 mt-8">
            <div>
              <div className="mb-2 block">
                <Label htmlFor="number" className="font-semibold" value={t('login.form.label_mobile')} />
              </div>
              <TextInput 
                id="number" 
                type="tel" 
                placeholder={t('login.form.placeholder_mobile')} 
                required 
                className="focus:ring-blue-500"
              />
            </div>

            <div>
              <div className="mb-2 block">
                <Label htmlFor="password1" className="font-semibold" value={t('login.form.label_password')} />
              </div>
              <TextInput 
                id="password1" 
                type="password" 
                placeholder={t('login.form.placeholder_password')}
                required 
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" className="cursor-pointer" />
                <Label htmlFor="remember" className="cursor-pointer text-sm font-medium text-slate-600">
                    {t('login.form.remember')}
                </Label>
              </div>
              <a href="#" className="text-sm font-bold text-blue-600 hover:underline">
                  {t('login.form.forgot')}
              </a>
            </div>

            <Button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700 py-1 shadow-lg shadow-blue-200 transition-all active:scale-95"
            >
              <span className="text-lg font-bold uppercase tracking-wide">
                  {t('login.form.btn_submit')}
              </span>
            </Button>

            <div className="text-center pt-4 border-t border-slate-100">
              <span className="text-slate-500 text-sm">
                {t('login.form.new_user')}{" "}
                <a onClick={Handlepage} href="#" className="text-blue-600 font-bold hover:underline ml-1">
                  {t('login.form.register_link')}
                </a>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Loginform;
