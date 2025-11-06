import { useLanguage } from '../contexts/LanguageContext';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { question: t('faq1Q'), answer: t('companyDesc') },
    { question: t('faq2Q'), answer: t('experienceDesc') },
    { question: t('faq3Q'), answer: t('guaranteeDesc') },
    { question: t('faq4Q'), answer: t('guaranteeDesc') },
  ];

  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="sticky top-8 animate-fade-in-left">
            <img
              src="https://images.pexels.com/photos/162568/gears-cogs-machine-machinery-162568.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Industrial Machinery"
              className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
            />
          </div>

          <div className="space-y-6 animate-fade-in-right">
            <h2 className="text-5xl font-black text-gray-900 mb-12">{t('faq')}</h2>

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-2xl"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-xl font-bold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center transform transition-transform hover:scale-110">
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-white" />
                    ) : (
                      <Plus className="w-5 h-5 text-white" />
                    )}
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 pt-0 text-gray-700 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
