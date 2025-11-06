import { useLanguage } from '../contexts/LanguageContext';
import { ArrowRight, Award, Users, Package, Target } from 'lucide-react';

export function Products() {
  const { t } = useLanguage();

  const features = [
    { icon: Award, title: t('quality') },
    { icon: Users, title: t('experience') },
    { icon: Package, title: t('assortment') },
    { icon: Target, title: t('individual') },
  ];

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <Icon className="w-12 h-12 text-red-600 mb-4 relative z-10 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-bold text-lg relative z-10">{feature.title}</h3>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="group relative bg-gray-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="p-8 lg:p-12">
              <h3 className="text-4xl font-black text-gray-900 mb-6">{t('valves')}</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">{t('valvesDesc')}</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">{t('valvesFeature1')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">{t('valvesFeature2')}</span>
                </li>
              </ul>
              <button className="group/btn flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all transform hover:scale-105">
                {t('moreDetails')}
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="h-64 lg:h-auto">
              <img
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Valves"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="group relative bg-gray-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="p-8 lg:p-12">
              <h3 className="text-4xl font-black text-gray-900 mb-6">{t('cranes')}</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">{t('valvesDesc')}</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">{t('valvesFeature1')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">{t('valvesFeature2')}</span>
                </li>
              </ul>
              <button className="group/btn flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all transform hover:scale-105">
                {t('moreDetails')}
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="h-64 lg:h-auto">
              <img
                src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Cranes"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
