
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured }) => {
  if (featured) {
    return (
      <div className="group relative overflow-hidden bg-gray-900 text-white h-[500px] md:h-[600px] cursor-pointer rounded-2xl shadow-2xl">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-3xl">
          <span className="inline-block bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-widest mb-4">
            {article.category}
          </span>
          <h2 className="text-3xl md:text-5xl font-oswald font-black leading-tight mb-4 group-hover:text-red-500 transition-colors italic uppercase tracking-tight">
            {article.title}
          </h2>
          <p className="text-gray-300 text-lg line-clamp-2 mb-6 hidden md:block leading-relaxed">
            {article.excerpt}
          </p>
          <div className="flex items-center space-x-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            <span>By {article.author}</span>
            <span className="text-red-600">•</span>
            <span>{article.date}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1e293b] border border-slate-100 dark:border-white/5 hover:shadow-2xl transition-all duration-500 group cursor-pointer flex flex-col h-full rounded-2xl overflow-hidden hover:-translate-y-2">
      <div className="relative overflow-hidden aspect-[16/10]">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
        <span className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md text-white px-3 py-1 text-[9px] font-black uppercase tracking-widest border border-white/10 rounded-md">
          {article.category}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-oswald font-black leading-tight mb-3 group-hover:text-red-600 transition-colors uppercase italic tracking-tight">
          {article.title}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-3 mb-6 flex-grow leading-relaxed font-medium">
          {article.excerpt}
        </p>
        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 border-t border-slate-100 dark:border-white/5 pt-5">
          <span className="group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{article.author}</span>
          <span className="text-red-600 group-hover:scale-150 transition-transform">{article.date}</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
