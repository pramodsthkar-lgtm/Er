import React, { useState } from 'react';
import { Calendar, Clock, Users, User, Phone } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../i18n';

export const BookingSection: React.FC = () => {
  const { language } = useAppContext();
  const t = useTranslation(language);
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="book" className="py-20 bg-golden-50 dark:bg-[#1a1a1a] transition-colors relative">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="bg-white dark:bg-[#121212] rounded-3xl shadow-2xl overflow-hidden border border-golden-100 dark:border-white/10">
          <div className="p-8 md:p-14">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-serif text-gray-900 dark:text-white">
                {t.bookTable}
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                Reserve your spot to enjoy a delightful dining experience with your family.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 p-6 rounded-2xl text-center">
                <h3 className="text-xl font-bold mb-2">🎉 Success!</h3>
                <p>{t.bookingSuccess}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
                    <input required type="text" placeholder={t.name} className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white focus:ring-2 focus:ring-golden-500 focus:outline-none transition-colors" />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
                    <input required type="tel" placeholder={t.mobile} className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white focus:ring-2 focus:ring-golden-500 focus:outline-none transition-colors" />
                  </div>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
                    <input required type="date" className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white focus:ring-2 focus:ring-golden-500 focus:outline-none transition-colors [&::-webkit-calendar-picker-indicator]:dark:invert" />
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
                    <input required type="time" className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white focus:ring-2 focus:ring-golden-500 focus:outline-none transition-colors [&::-webkit-calendar-picker-indicator]:dark:invert" />
                  </div>
                  <div className="relative md:col-span-2">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
                    <select required className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white focus:ring-2 focus:ring-golden-500 focus:outline-none appearance-none transition-colors">
                      <option value="" className="dark:bg-gray-900">{t.guests}</option>
                      <option value="1" className="dark:bg-gray-900">1 Person</option>
                      <option value="2" className="dark:bg-gray-900">2 People</option>
                      <option value="3" className="dark:bg-gray-900">3 People</option>
                      <option value="4" className="dark:bg-gray-900">4 People</option>
                      <option value="5+" className="dark:bg-gray-900">5+ People</option>
                    </select>
                  </div>
                </div>
                <div className="text-center pt-4">
                  <button type="submit" className="px-10 py-4 bg-golden-500 hover:bg-golden-400 text-gray-900 font-bold rounded-full shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)] transition-all duration-300 w-full md:w-auto min-w-[200px]">
                    {t.submitBooking}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
