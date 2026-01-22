import React from 'react';

const Pricing: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-4xl font-extrabold text-center mb-8">Bảng Giá</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Gói Freemium */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-2">Freemium</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-4">Dành cho cá nhân trải nghiệm cơ bản.</p>
          <div className="text-4xl font-extrabold mb-4">Miễn phí</div>
          <ul className="mb-6 space-y-2 text-left">
            <li>✔️ Khám phá thư viện AI</li>
            <li>✔️ So sánh AI cơ bản</li>
            <li>✔️ Quản lý 1 subscription</li>
            <li>✔️ Gợi ý AI thông minh</li>
          </ul>
          <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all">Dùng thử</button>
        </div>
        {/* Gói Team/Startup */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-2">Team/Startup</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-4">Tối ưu cho nhóm và doanh nghiệp nhỏ.</p>
          <div className="text-4xl font-extrabold mb-4">$9<span className="text-lg font-normal">/tháng</span></div>
          <ul className="mb-6 space-y-2 text-left">
            <li>✔️ Tất cả tính năng Freemium</li>
            <li>✔️ Quản lý nhóm, phân quyền</li>
            <li>✔️ Thêm thành viên không giới hạn</li>
            <li>✔️ Thống kê, phân tích ROI</li>
            <li>✔️ Ưu tiên hỗ trợ</li>
          </ul>
          <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all">Đăng ký ngay</button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
