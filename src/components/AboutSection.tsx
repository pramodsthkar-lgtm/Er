import React from 'react';
import { Info, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../i18n';

export const AboutSection: React.FC = () => {
  const { language } = useAppContext();
  const t = useTranslation(language);

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-[#121212] transition-colors relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Image side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] border border-gray-200 dark:border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80" 
                alt="Restaurant Interior"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:bottom-12 lg:-right-12 bg-golden-500 text-gray-900 p-6 rounded-2xl shadow-[0_0_30px_rgba(234,179,8,0.3)] z-10 max-w-[200px]">
              <span className="block text-4xl font-bold mb-1 font-serif text-center">100%</span>
              <span className="block text-sm font-bold text-center">Pure Vegetarian</span>
            </div>
          </div>

          {/* Content side */}
          <div className="w-full lg:w-1/2 mt-12 lg:mt-0 lg:pl-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white font-serif">
              {t.about}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {t.aboutText}
            </p>
            
            <div className="space-y-6 mt-8">
              <div className="flex items-start">
                <div className="bg-golden-100 dark:bg-golden-500/10 p-4 rounded-full mr-4 text-golden-600 dark:text-golden-500">
                  <Info size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-xl mb-1">{t.speciality}</h4>
                  <p className="text-gray-500 dark:text-gray-400">South Indian, Chinese cuisine, and authentic Paneer delicacies.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-golden-100 dark:bg-golden-500/10 p-4 rounded-full mr-4 text-golden-600 dark:text-golden-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-xl mb-1">Opening Hours</h4>
                  <p className="text-gray-500 dark:text-gray-400">{t.openHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
