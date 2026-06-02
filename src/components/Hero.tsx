import React from 'react';
import { PhoneCall, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../i18n';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  const { language } = useAppContext();
  const t = useTranslation(language);

  return (
    <section id="home" className="relative pt-20 pb-12 lg:pt-[120px] lg:pb-[90px] overflow-hidden min-h-[85vh] flex items-center">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-black/70 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-wrap items-center">
          <div className="w-full lg:w-9/12 mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-10 text-white glassmorphism p-8 md:p-14 rounded-3xl"
            >
              <h1 className="mb-6 text-5xl md:text-7xl font-extrabold font-serif text-golden-400 drop-shadow-md">
                Shyam Darbar Restaurant
              </h1>
              <p className="mb-6 text-xl md:text-2xl font-medium text-gray-200">
                {t.heroSubtitle}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mt-10">
                <a 
                  href="#menu"
                  className="flex items-center justify-center px-8 py-4 text-base font-semibold text-gray-900 transition-all bg-golden-500 rounded-full hover:bg-golden-400 w-full sm:w-auto shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_30px_rgba(234,179,8,0.7)]"
                >
                  <ShoppingBag className="mr-2" size={20} />
                  {t.orderNow}
                </a>
                <a 
                  href="#book"
                  className="flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all bg-transparent border-2 border-golden-500 rounded-full hover:bg-golden-500/10 w-full sm:w-auto"
                >
                  <PhoneCall className="mr-2" size={20} />
                  {t.callNow}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
