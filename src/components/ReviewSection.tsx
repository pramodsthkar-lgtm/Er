import React from 'react';
import { Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../i18n';
import { reviews } from '../data';

export const ReviewSection: React.FC = () => {
  const { language } = useAppContext();
  const t = useTranslation(language);

  return (
    <section className="py-20 bg-gray-50 dark:bg-[#121212] transition-colors relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl border-b-2 border-golden-500 inline-block pb-2 font-bold mb-4 font-serif text-gray-900 dark:text-white">
            {t.customerReviews}
          </h2>
          <div className="flex justify-center flex-wrap gap-2 text-golden-500 mb-2 mt-4">
            <Star size={24} fill="currentColor" />
            <Star size={24} fill="currentColor" />
            <Star size={24} fill="currentColor" />
            <Star size={24} fill="currentColor" />
            <Star size={24} className="opacity-40" fill="currentColor" />
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">3.8 / 5 (700+ Reviews)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white dark:bg-[#0a0a0a] p-8 rounded-3xl shadow-sm border border-gray-200 dark:border-white/10 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex text-golden-400 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-6 italic leading-relaxed">
                "{review.text[language]}"
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-gray-900 dark:text-white">{review.author}</span>
                <span className="text-sm text-gray-500 dark:text-gray-500">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
