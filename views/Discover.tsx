
import React, { useState } from 'react';
import { MOCK_AIS } from '../constants';
import { Category } from '../types';
import { BookOpen, Palette, Code2, PenTool, CheckCircle, ExternalLink, Filter } from 'lucide-react';

const Discover: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  const categories = [
    { id: 'All', label: 'Tất cả', icon: <Filter size={20} /> },
    { id: 'Study', label: 'Học tập', icon: <BookOpen size={20} /> },
    { id: 'Design', label: 'Thiết kế', icon: <Palette size={20} /> },
    { id: 'Code', label: 'Lập trình', icon: <Code2 size={20} /> },
    { id: 'Content', label: 'Content', icon: <PenTool size={20} /> },
  ];

  const filteredAIs = selectedCategory === 'All' 
    ? MOCK_AIS 
    : MOCK_AIS.filter(ai => ai.category.includes(selectedCategory as Category));

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Khám phá AI</h1>
        <p className="text-slate-500 dark:text-slate-400">Tìm kiếm trợ lý AI phù hợp nhất với công việc của bạn.</p>
      </div>

      {/* Categories Selection */}
      <div className="flex flex-wrap gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all shadow-sm ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white shadow-blue-500/20'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* AI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAIs.length > 0 ? (
          filteredAIs.map((ai) => (
            <div key={ai.id} className="group bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-400 transition-all hover:shadow-2xl hover:shadow-blue-500/5 flex flex-col">
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 p-2 border border-slate-100 dark:border-slate-700 flex items-center justify-center">
                  <img src={ai.logo} alt={ai.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-emerald-500 dark:text-emerald-400 font-bold text-lg flex items-center gap-1">
                    {ai.matchScore}% 
                    <span className="text-xs font-medium text-slate-400">match</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-md mt-1 font-bold ${ai.priceType === 'Free' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                    {ai.priceType}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{ai.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 flex-1">{ai.description}</p>
              
              <div className="space-y-2 mb-6">
                {ai.pros.slice(0, 2).map((pro, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                    <span>{pro}</span>
                  </div>
                ))}
              </div>

              <button className="w-full py-3 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-900 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                Xem chi tiết
                <ExternalLink size={16} />
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="text-slate-300 dark:text-slate-700 mb-4 flex justify-center">
              <Filter size={64} />
            </div>
            <h3 className="text-xl font-bold mb-2">Chưa có kết quả</h3>
            <p className="text-slate-500 dark:text-slate-400">Hãy thử chọn một danh mục khác.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Discover;
