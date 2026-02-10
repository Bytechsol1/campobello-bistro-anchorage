
import React from 'react';
import { Star, Quote, Heart } from 'lucide-react';
import { Review } from '../types';

const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Anna G.',
    rating: 5,
    date: 'February 2015',
    content: "Good burger! My family loves this place. It's our absolute go-to for weekend lunch."
  },
  {
    id: '2',
    author: 'Refried',
    rating: 5,
    date: 'November 2007',
    content: "Whiskey Burger is the best burger ever! Don't miss out on those bottomless fries. Worth the drive from Eagle River."
  },
  {
    id: '3',
    author: 'Jim H.',
    rating: 5,
    date: 'August 2015',
    content: "Classic gourmet style. We've been coming here for years. Tikahtnu location is fast and friendly."
  },
  {
    id: '4',
    author: 'BestAnchorage',
    rating: 4,
    date: 'January 2011',
    content: "The concept is amazing. Love the bottomless root beer floats and the atmosphere is always fun."
  }
];

const ReviewSection: React.FC = () => {
  return (
    <section className="py-32 bg-stone-50 overflow-hidden" id="reviews">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-24 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest">
            <Heart size={14} fill="currentColor" /> Real Feedback
          </div>
          <h2 className="text-5xl md:text-7xl font-bungee text-slate-900 leading-none">THE <span className="text-red-600 italic">VOICE</span> OF ANCHORAGE</h2>
          <p className="text-slate-500 text-lg font-medium">Stories from the tables of Tikahtnu Commons.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REVIEWS.map((review, idx) => (
            <div 
              key={review.id} 
              className={`bg-white p-10 rounded-[2.5rem] relative group border-2 border-transparent hover:border-red-600 hover:shadow-2xl transition-all duration-500 ${idx % 2 === 1 ? 'md:mt-12' : ''}`}
            >
              <div className="flex mb-6 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < review.rating ? "text-yellow-400 fill-current" : "text-slate-200"} 
                  />
                ))}
              </div>
              
              <div className="relative mb-8">
                <Quote className="absolute -top-4 -left-6 w-12 h-12 text-red-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-slate-700 text-lg font-bold leading-relaxed relative z-10 italic">"{review.content}"</p>
              </div>
              
              <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-slate-900 tracking-tight">{review.author}</h4>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{review.date}</p>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-xs">
                  {review.author[0]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
