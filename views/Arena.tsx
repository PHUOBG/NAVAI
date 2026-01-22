import React, { useState } from 'react';
import { MOCK_AIS } from '../constants';

const Arena: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [ai1, setAi1] = useState(MOCK_AIS[0]?.id || '');
  const [ai2, setAi2] = useState(MOCK_AIS[1]?.id || '');
  const [result1, setResult1] = useState('');
  const [result2, setResult2] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCompare = () => {
    setLoading(true);
    // Mô phỏng kết quả trả về từ AI
    setTimeout(() => {
      setResult1(`Kết quả từ ${MOCK_AIS.find(ai => ai.id === ai1)?.name}:\n"${prompt}" => ... (demo)`);
      setResult2(`Kết quả từ ${MOCK_AIS.find(ai => ai.id === ai2)?.name}:\n"${prompt}" => ... (demo)`);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto py-12 space-y-8">
      <h1 className="text-4xl font-extrabold text-center mb-6">AI Battle Arena</h1>
      <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
        <textarea
          className="w-full md:w-2/3 p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-lg"
          rows={3}
          placeholder="Nhập prompt để so sánh..."
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
        />
        <button
          className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all mt-4 md:mt-0"
          onClick={handleCompare}
          disabled={loading || !prompt || ai1 === ai2}
        >
          {loading ? 'Đang so sánh...' : 'So sánh'}
        </button>
      </div>
      <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
        <div className="flex flex-col gap-2">
          <label className="font-semibold">AI 1</label>
          <select className="p-2 rounded border" value={ai1} onChange={e => setAi1(e.target.value)}>
            {MOCK_AIS.map(ai => (
              <option key={ai.id} value={ai.id}>{ai.name}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-semibold">AI 2</label>
          <select className="p-2 rounded border" value={ai2} onChange={e => setAi2(e.target.value)}>
            {MOCK_AIS.map(ai => (
              <option key={ai.id} value={ai.id}>{ai.name}</option>
            ))}
          </select>
        </div>
      </div>
      {(result1 || result2) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow">
            <h2 className="font-bold text-lg mb-2">{MOCK_AIS.find(ai => ai.id === ai1)?.name}</h2>
            <pre className="whitespace-pre-wrap text-slate-700 dark:text-slate-200">{result1}</pre>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow">
            <h2 className="font-bold text-lg mb-2">{MOCK_AIS.find(ai => ai.id === ai2)?.name}</h2>
            <pre className="whitespace-pre-wrap text-slate-700 dark:text-slate-200">{result2}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default Arena;
