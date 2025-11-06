import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MessageCircle, Youtube, Send, Phone } from 'lucide-react';

export function Hero() {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-96 h-96 bg-red-600 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-red-600 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
      </div>

      <header className="relative z-10 flex justify-between items-center p-6 lg:px-12">
        <div className="flex items-center gap-8">
          <div className="text-white">
            <div className="text-2xl font-bold tracking-wider">NAMANGANMASH</div>
            <div className="text-xs text-gray-400 mt-1 tracking-wide">INDUSTRIAL SOLUTIONS</div>
          </div>
        </div>
        <LanguageSwitcher />
      </header>

      <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <div className="flex gap-4 mb-6">
                <a href="#" className="w-12 h-12 bg-red-600 hover:bg-red-700 flex items-center justify-center rounded transition-all transform hover:scale-110">
                  <MessageCircle className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-red-600 hover:bg-red-700 flex items-center justify-center rounded transition-all transform hover:scale-110">
                  <Youtube className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-red-600 hover:bg-red-700 flex items-center justify-center rounded transition-all transform hover:scale-110">
                  <Send className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-red-600 hover:bg-red-700 flex items-center justify-center rounded transition-all transform hover:scale-110">
                  <Phone className="w-5 h-5 text-white" />
                </a>
              </div>

              <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight tracking-tight">
                {t('heroTitle')}
              </h1>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
              {t('heroSubtitle')}
            </p>

            <button className="group relative px-8 py-4 bg-red-600 text-white font-bold text-lg rounded-lg overflow-hidden transition-all hover:bg-red-700 hover:shadow-2xl hover:shadow-red-600/50 transform hover:scale-105">
              <span className="relative z-10">{t('aboutUs')}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </button>
          </div>

          <div className="relative animate-fade-in-right">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent rounded-2xl transform rotate-3"></div>
              <img
                src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Industrial Valves"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-red-600 rounded-full blur-3xl opacity-50 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-100 to-transparent"></div>
    </div>
  );
}
