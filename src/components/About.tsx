import { useLanguage } from '../contexts/LanguageContext';
import { useEffect, useState, useRef } from 'react';

function CountUpAnimation({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <div ref={ref}>{count}{suffix}</div>;
}

export function About() {
  const { t } = useLanguage();

  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl font-black text-gray-900 mb-4 tracking-tight">
            {t('reliability')}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative group animate-fade-in-left">
            <div className="absolute inset-0 bg-red-600 rounded-2xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
            <img
              src="https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Pipe Fittings"
              className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="space-y-6 animate-fade-in-right">
            <p className="text-lg text-gray-700 leading-relaxed">
              {t('companyDesc')}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              {t('experienceDesc')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
            <div className="text-6xl font-black text-red-600 mb-4 group-hover:scale-110 transition-transform">
              {t('yearsPlus')}
            </div>
            <p className="text-gray-600 font-medium">{t('experienceDesc').split('.')[0]}</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
            <div className="text-6xl font-black text-red-600 mb-4 group-hover:scale-110 transition-transform">
              {t('hoursDelivery')}
            </div>
            <p className="text-gray-600 font-medium">{t('deliveryDesc')}</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
            <div className="text-6xl font-black text-red-600 mb-4 group-hover:scale-110 transition-transform">
              <CountUpAnimation end={5000} />
            </div>
            <p className="text-gray-600 font-medium">{t('productsDesc')}</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
            <div className="text-6xl font-black text-red-600 mb-4 group-hover:scale-110 transition-transform">
              <CountUpAnimation end={100} suffix="+" />
            </div>
            <p className="text-gray-600 font-medium">{t('manufacturersDesc')}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-left">
            <h3 className="text-4xl font-black text-gray-900">{t('fiveYears')}</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              {t('guaranteeDesc')}
            </p>
            <button className="px-8 py-4 bg-red-600 text-white font-bold text-lg rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-2xl">
              {t('aboutCompany')}
            </button>
          </div>

          <div className="relative group animate-fade-in-right">
            <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent rounded-2xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
            <img
              src="https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Quality Guarantee"
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
