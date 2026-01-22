
import React, { useEffect, useState } from 'react';
import { MOCK_USER_SUBS, MOCK_AIS } from '../constants';
import { CreditCard, Zap, Calendar, AlertCircle, ArrowUpRight, Bell } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  const activeSubs = MOCK_USER_SUBS.filter(s => s.status !== 'Expired');
  const expiringSubs = MOCK_USER_SUBS.filter(s => s.status === 'Expiring');
  const expiringCount = expiringSubs.length;
  const totalCost = activeSubs.reduce((sum, s) => sum + s.price, 0);
  const getAIDetails = (id: string) => MOCK_AIS.find(ai => ai.id === id);

  // Biểu đồ ROI: phân bổ chi phí theo AI
  const pieData = activeSubs.map(sub => {
    const ai = getAIDetails(sub.aiId);
    return {
      name: ai?.name || sub.aiId,
      value: sub.price,
    };
  });
  const COLORS = ['#6366F1', '#F59E42', '#10B981', '#F43F5E', '#A78BFA', '#FBBF24'];

  // Thông báo nhắc gia hạn
  const [showReminder, setShowReminder] = useState(false);
  useEffect(() => {
    if (expiringCount > 0) {
      setShowReminder(true);
      const timer = setTimeout(() => setShowReminder(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [expiringCount]);

  return (
    <div className="space-y-10">
      {/* Thông báo nhắc gia hạn */}
      {showReminder && (
        <div className="fixed top-6 right-6 z-50 bg-orange-100 dark:bg-orange-900/80 border border-orange-300 dark:border-orange-800 rounded-2xl shadow-lg p-6 flex items-center gap-4 animate-bounce">
          <Bell size={32} className="text-orange-500" />
          <div>
            <div className="font-bold text-orange-800 dark:text-orange-300 mb-1">Có {expiringCount} dịch vụ AI sắp hết hạn!</div>
            <ul className="text-sm text-orange-700 dark:text-orange-200 list-disc pl-4">
              {expiringSubs.map(sub => (
                <li key={sub.aiId}>Dịch vụ <b>{getAIDetails(sub.aiId)?.name}</b> sẽ hết hạn vào <b>{sub.renewalDate}</b></li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Chào buổi sáng, John! 👋</h1>
          <p className="text-slate-500 dark:text-slate-400">Hôm nay là một ngày tuyệt vời để khám phá công nghệ mới.</p>
        </div>
        <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
          <Zap size={18} />
          <span>Thêm AI mới</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
              <Zap size={24} />
            </div>
            <h3 className="font-semibold text-slate-500 dark:text-slate-400">AI đang dùng</h3>
          </div>
          <div className="text-4xl font-extrabold">{activeSubs.length}</div>
          <div className="mt-2 text-sm text-emerald-500 flex items-center gap-1">
            <ArrowUpRight size={14} />
            <span>+1 trong tháng này</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400">
              <CreditCard size={24} />
            </div>
            <h3 className="font-semibold text-slate-500 dark:text-slate-400">Chi phí / tháng</h3>
          </div>
          <div className="text-4xl font-extrabold">${totalCost}</div>
          <div className="mt-2 text-sm text-slate-400">Tối ưu hơn 12% so với tháng trước</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400">
              <AlertCircle size={24} />
            </div>
            <h3 className="font-semibold text-slate-500 dark:text-slate-400">Sắp hết hạn</h3>
          </div>
          <div className="text-4xl font-extrabold">{expiringCount}</div>
          <div className="mt-2 text-sm text-orange-500">Cần xử lý ngay hôm nay</div>
        </div>
      </div>

      {/* Biểu đồ ROI - Pie Chart */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-8">
        <h2 className="text-xl font-bold mb-4">Phân tích chi phí AI (ROI)</h2>
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Main List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-xl font-bold">Danh sách AI của tôi</h2>
          <button className="text-blue-600 font-semibold text-sm hover:underline">Xem tất cả</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-4">Tên AI</th>
                <th className="px-6 py-4">Gói cước</th>
                <th className="px-6 py-4">Ngày gia hạn</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4 text-right">Chi tiết</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MOCK_USER_SUBS.map((sub) => {
                const ai = getAIDetails(sub.aiId);
                return (
                  <tr key={sub.aiId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 p-1 flex items-center justify-center">
                          <img src={ai?.logo} alt="" className="w-full h-full object-contain" />
                        </div>
                        <span className="font-bold">{ai?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-medium">
                        {sub.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <Calendar size={14} />
                        {sub.renewalDate}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold ${
                        sub.status === 'Healthy' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                        sub.status === 'Expiring' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                        'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                      }`}>
                        {sub.status === 'Healthy' ? 'Ổn định' : sub.status === 'Expiring' ? 'Sắp hết hạn' : 'Đã quá hạn'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-blue-600 transition-colors">
                        <ArrowUpRight size={20} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
