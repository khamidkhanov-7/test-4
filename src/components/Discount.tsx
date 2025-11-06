import { useLanguage } from '../contexts/LanguageContext';
import { CheckCircle } from 'lucide-react';

export function Discount() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-gradient-to-r from-gray-900 via-black to-gray-900 py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute w-96 h-96 bg-red-600 rounded-full blur-3xl top-0 left-1/4 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-red-600 rounded-full blur-3xl bottom-0 right-1/4 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-left">
            <div className="inline-block">
              <div className="bg-red-600 text-white px-8 py-4 rounded-lg transform -rotate-2 hover:rotate-0 transition-transform">
                <div className="text-5xl font-black">{t('discount')}</div>
              </div>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              {t('discountDesc')}
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <p className="text-gray-300">{t('discountNote1')}</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <p className="text-gray-300">{t('discountNote2')}</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <p className="text-gray-300">{t('discountNote3')}</p>
              </div>
            </div>
          </div>

          <div className="relative group animate-fade-in-right">
            <div className="absolute inset-0 bg-red-600 rounded-2xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
            <img
              src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Industrial Equipment"
              className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
