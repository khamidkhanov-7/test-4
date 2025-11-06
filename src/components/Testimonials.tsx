import { useLanguage } from '../contexts/LanguageContext';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface Testimonial {
  id: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  text_uz: string;
  text_ru: string;
  text_en: string;
  date: string;
  order_index: number;
}

export function Testimonials() {
  const { t, language } = useLanguage();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTestimonials() {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('order_index', { ascending: true });

      if (!error && data) {
        setTestimonials(data);
      }
      setIsLoading(false);
    }

    fetchTestimonials();
  }, []);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (isLoading || testimonials.length === 0) {
    return null;
  }

  const current = testimonials[currentIndex];

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6 lg:px-12">
        <h2 className="text-5xl font-black text-gray-900 text-center mb-16 animate-fade-in-up">
          {t('reviews')}
        </h2>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute -top-8 -left-8 w-24 h-24 bg-red-600 rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-red-600 rounded-full opacity-10 animate-pulse delay-1000"></div>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative group animate-fade-in-left">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent rounded-2xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              <img
                src="https://images.pexels.com/photos/3760089/pexels-photo-3760089.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt={language === 'uz' ? current.name_uz : language === 'ru' ? current.name_ru : current.name_en}
                className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative bg-gray-50 p-8 lg:p-12 rounded-2xl shadow-xl animate-fade-in-right">
              <Quote className="w-16 h-16 text-red-600 opacity-20 mb-6" />

              <div className="space-y-6">
                <p className="text-xl text-gray-700 leading-relaxed italic">
                  "{language === 'uz' ? current.text_uz : language === 'ru' ? current.text_ru : current.text_en}"
                </p>

                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {language === 'uz' ? current.name_uz : language === 'ru' ? current.name_ru : current.name_en}
                  </div>
                  <div className="text-gray-500 mt-1">{current.date}</div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={prev}
                  className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-all transform hover:scale-110 shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  onClick={next}
                  className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-all transform hover:scale-110 shadow-lg"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="flex gap-2 mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex ? 'w-8 bg-red-600' : 'w-2 bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
