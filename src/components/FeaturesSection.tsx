import React from 'react';
import { Leaf, Users, Gift, Coffee, Utensils, Smartphone, ThumbsUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';

export const FeaturesSection: React.FC = () => {
  const { language } = useAppContext();

  const features = [
    { icon: <Leaf size={28} />, title: language === 'en' ? 'Pure Vegetarian' : 'शुद्ध शाकाहारी', desc: language === 'en' ? '100% Pure Veg Options' : '100% शुद्ध शाकाहारी विकल्प' },
    { icon: <Users size={28} />, title: language === 'en' ? 'Family Dining' : 'पारिवारिक भोजन', desc: language === 'en' ? 'Great for families & kids' : 'परिवार और बच्चों के लिए बढ़िया' },
    { icon: <Gift size={28} />, title: language === 'en' ? 'Party Orders' : 'पार्टी आदेश', desc: language === 'en' ? 'Available for all occasions' : 'सभी अवसरों के लिए उपलब्ध' },
    { icon: <Coffee size={28} />, title: language === 'en' ? 'South Indian' : 'दक्षिण भारतीय', desc: language === 'en' ? 'Authentic South Indian food' : 'प्रामाणिक दक्षिण भारतीय भोजन' },
    { icon: <Utensils size={28} />, title: language === 'en' ? 'Chinese Cuisine' : 'चीनी व्यंजन', desc: language === 'en' ? 'Delicious Chinese options' : 'स्वादिष्ट चीनी विकल्प' },
    { icon: <Smartphone size={28} />, title: language === 'en' ? 'Online Ordering' : 'ऑनलाइन ऑर्डर', desc: language === 'en' ? 'Order from your mobile' : 'अपने मोबाइल से ऑर्डर करें' },
  ];

  return (
    <section className="py-20 bg-white dark:bg-[#0a0a0a] transition-colors relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl border-b-2 border-golden-500 inline-block pb-2 font-bold mb-4 font-serif text-gray-900 dark:text-white">
            {language === 'en' ? 'Why Choose Us' : 'हमें क्यों चुनें'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={index}
              className="bg-gray-50 dark:bg-[#121212] border border-gray-200 dark:border-white/10 p-8 rounded-3xl text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 mx-auto bg-golden-100 dark:bg-golden-500/10 text-golden-600 dark:text-golden-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-golden-500 group-hover:text-gray-900 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{feature.title}</h3>
              <p className="text-gray-500 dark:text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
