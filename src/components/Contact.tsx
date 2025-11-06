import { useLanguage } from '../contexts/LanguageContext';
import { useState } from 'react';
import { Send, MessageCircle } from 'lucide-react';

export function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    comment: '',
    agreed: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="relative bg-gradient-to-br from-red-600 to-red-700 py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute w-96 h-96 bg-white rounded-full blur-3xl top-0 right-0 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-white rounded-full blur-3xl bottom-0 left-0 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-5xl font-black text-white mb-4">{t('leaveRequest')}</h2>
            <p className="text-xl text-white/90">{t('requestSubtitle')}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative group animate-fade-in-left hidden lg:block">
              <div className="absolute inset-0 bg-white rounded-2xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              <img
                src="https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Contact Us"
                className="relative rounded-2xl shadow-2xl w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-right">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
                <div className="space-y-6">
                  <div>
                    <input
                      type="text"
                      placeholder={t('yourName')}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-6 py-4 bg-white rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/50 transition-all"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder={t('phone')}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="w-full px-6 py-4 bg-white rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/50 transition-all"
                    />
                  </div>

                  <div>
                    <textarea
                      placeholder={t('comment')}
                      value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                      rows={5}
                      className="w-full px-6 py-4 bg-white rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/50 transition-all resize-none"
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="agree"
                      checked={formData.agreed}
                      onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                      required
                      className="w-5 h-5 mt-1 rounded border-2 border-white bg-white/20 checked:bg-white focus:ring-2 focus:ring-white/50 cursor-pointer"
                    />
                    <label htmlFor="agree" className="text-white text-sm cursor-pointer">
                      {t('agreeTerms')}
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-white text-red-600 font-bold text-lg rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl"
                  >
                    {t('send')}
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-50">
        <button className="group w-16 h-16 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 animate-bounce">
          <MessageCircle className="w-8 h-8 text-white" />
        </button>
        <div className="absolute -top-2 -right-2 w-20 h-20 border-4 border-red-600 rounded-full animate-ping opacity-20"></div>
      </div>
    </section>
  );
}
