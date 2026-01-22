
import React from 'react';
import { MOCK_USER_SUBS, MOCK_AIS } from '../constants';
import { Bell, BellOff, Calendar, CreditCard, ShieldAlert } from 'lucide-react';

const Subscriptions: React.FC = () => {
  const getAIDetails = (id: string) => MOCK_AIS.find(ai => ai.id === id);

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <h1 className="text-3xl font-bold mb-2">Quản lý gia hạn</h1>
        <p className="text-slate-500 dark:text-slate-400">Theo dõi chu kỳ thanh toán và nhận thông báo nhắc nhở.</p>
      </div>

      {/* Alerts */}
      <div className="space-y-4">
        {MOCK_USER_SUBS.filter(s => s.status !== 'Healthy').map(sub => (
          <div key={sub.aiId} className={`flex items-center gap-4 p-4 rounded-2xl border ${
            sub.status === 'Expiring' 
              ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800/50 text-orange-800 dark:text-orange-300'
              : 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800/50 text-rose-800 dark:text-rose-300'
          }`}>
            <ShieldAlert size={24} className="shrink-0" />
            <div className="flex-1">
              <p className="font-bold">
                {sub.status === 'Expiring' 
                  ? `Dịch vụ ${getAIDetails(sub.aiId)?.name} sắp hết hạn vào ${sub.renewalDate}`
                  : `Dịch vụ ${getAIDetails(sub.aiId)?.name} đã quá hạn gia hạn!`
                }
              </p>
              <p className="text-sm opacity-80">Vui lòng cập nhật thông tin thanh toán để tiếp tục sử dụng dịch vụ không bị gián đoạn.</p>
            </div>
            <button className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
              sub.status === 'Expiring' ? 'bg-orange-600 text-white' : 'bg-rose-600 text-white'
            }`}>
              Gia hạn ngay
            </button>
          </div>
        ))}
      </div>

      {/* Sub List */}
      <div className="grid grid-cols-1 gap-4">
        {MOCK_USER_SUBS.map((sub) => {
          const ai = getAIDetails(sub.aiId);
          return (
            <div key={sub.aiId} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 p-2 border border-slate-100 dark:border-slate-700 flex items-center justify-center shrink-0">
                  <img src={ai?.logo} alt="" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{ai?.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <span className="font-medium text-slate-900 dark:text-white">${sub.price}/tháng</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span>Gói {sub.plan}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase">Ngày gia hạn</span>
                  <div className="flex items-center gap-2 font-semibold">
                    <Calendar size={16} className="text-blue-500" />
                    {sub.renewalDate}
                  </div>
                </div>

                <div className="flex flex-col items-start min-w-[120px]">
                  <span className="text-xs font-bold text-slate-400 uppercase mb-2">Nhắc nhở</span>
                  <button className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    sub.remindersEnabled 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}>
                    {sub.remindersEnabled ? <Bell size={14} /> : <BellOff size={14} />}
                    {sub.remindersEnabled ? 'Đang bật' : 'Đã tắt'}
                  </button>
                </div>

                <button className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                  <CreditCard size={20} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Subscriptions;
