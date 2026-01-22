
import React from 'react';
import { MOCK_AIS } from '../constants';
import { Check, X, Star } from 'lucide-react';

const Compare: React.FC = () => {
  const compareList = MOCK_AIS.slice(0, 4); // Just take the first 4 for demo

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">So sánh trực quan</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Chúng tôi đã tổng hợp các tiêu chí quan trọng nhất giúp bạn đưa ra lựa chọn sáng suốt.</p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900">
              <th className="p-8 w-1/5 text-slate-400 font-bold uppercase text-xs tracking-widest border-b border-slate-200 dark:border-slate-800">Tính năng</th>
              {compareList.map(ai => (
                <th key={ai.id} className="p-8 w-1/5 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 p-2 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center justify-center mb-2">
                      <img src={ai.logo} alt="" className="w-full h-full object-contain" />
                    </div>
                    <h3 className="text-lg font-bold">{ai.name}</h3>
                    {ai.tags.map(tag => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded font-bold uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            <tr>
              <td className="p-8 font-bold text-slate-700 dark:text-slate-300">Giá theo tháng</td>
              {compareList.map(ai => (
                <td key={ai.id} className="p-8 text-center text-xl font-bold">
                  {ai.monthlyPrice ? `$${ai.monthlyPrice}` : 'Free'}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-8 font-bold text-slate-700 dark:text-slate-300">Độ ổn định</td>
              {compareList.map(ai => (
                <td key={ai.id} className="p-8 text-center">
                  <div className="flex justify-center gap-1 text-yellow-400">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill={ai.matchScore > 93 ? "currentColor" : "none"} />
                  </div>
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-8 font-bold text-slate-700 dark:text-slate-300">Hỗ trợ đa phương thức</td>
              {compareList.map(ai => (
                <td key={ai.id} className="p-8 text-center">
                  {ai.category.length > 2 ? <Check className="mx-auto text-emerald-500" size={24} /> : <X className="mx-auto text-slate-300 dark:text-slate-700" size={24} />}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-8 font-bold text-slate-700 dark:text-slate-300">Mobile App</td>
              {compareList.map(ai => (
                <td key={ai.id} className="p-8 text-center">
                   <Check className="mx-auto text-emerald-500" size={24} />
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-8 font-bold text-slate-700 dark:text-slate-300">Điểm mạnh chính</td>
              {compareList.map(ai => (
                <td key={ai.id} className="p-8 text-center">
                  <div className="flex flex-col gap-2">
                    {ai.pros.slice(0, 2).map((p, i) => (
                      <span key={i} className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">{p}</span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="bg-blue-600 rounded-3xl p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-blue-500/20">
        <div>
          <h2 className="text-3xl font-bold mb-2">Bạn vẫn chưa quyết định được?</h2>
          <p className="text-blue-100">Hãy để chúng tôi tư vấn miễn phí dựa trên quy trình làm việc của bạn.</p>
        </div>
        <button className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold text-lg hover:shadow-xl transition-all whitespace-nowrap">
          Nhận tư vấn 1-1
        </button>
      </div>
    </div>
  );
};

export default Compare;
