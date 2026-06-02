import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../i18n';
import { categories, menuItems } from '../data';
import { motion } from 'motion/react';

export const MenuSection: React.FC = () => {
  const { language } = useAppContext();
  const t = useTranslation(language);
  
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory;
    const matchesSearch = item.name[language].toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description[language].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-20 bg-white dark:bg-[#0a0a0a] transition-colors relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl border-b-2 border-golden-500 inline-block pb-2 font-bold mb-4 font-serif text-gray-900 dark:text-white">
            {t.ourMenu}
          </h2>
          
          <div className="max-w-md mx-auto mt-8 relative">
            <input 
              type="text" 
              placeholder={t.searchFood} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-golden-500 backdrop-blur-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
              activeCategory === 'all' 
                ? 'bg-golden-500 text-gray-900 shadow-[0_0_15px_rgba(234,179,8,0.4)]' 
                : 'bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10'
            }`}
          >
            {t.allCategories}
          </button>
          
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat.id 
                  ? 'bg-golden-500 text-gray-900 shadow-[0_0_15px_rgba(234,179,8,0.4)]' 
                  : 'bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10'
              }`}
            >
              {cat.name[language]}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 6) * 0.1 }}
              key={item.id} 
              className="flex border border-gray-100 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_10px_30px_rgba(234,179,8,0.1)] hover:-translate-y-1 transition-all duration-300 bg-white dark:bg-[#121212] group"
            >
              <div className="w-full p-4 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-start gap-2">
                      {item.isVegetarian && (
                          <div className="inline-flex items-center justify-center w-5 h-5 border border-green-600 p-[2px] mt-1 flex-shrink-0">
                              <div className="w-full h-full bg-green-600 rounded-full"></div>
                          </div>
                      )}
                      <h3 className="font-bold text-lg dark:text-white leading-tight">
                        {item.name[language]}
                      </h3>
                  </div>
                  <span className="font-bold text-golden-500 whitespace-nowrap ml-4">₹{item.price}</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 pl-7">
                  {item.description[language]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center text-gray-500 dark:text-gray-400 py-12">
            No items found matching your search.
          </div>
        )}
      </div>
    </section>
  );
};
