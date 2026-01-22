
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Rocket, Target, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Nav */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-2xl text-blue-600">
          <Target size={32} />
          <span>AI Navigator</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-slate-600 dark:text-slate-300 font-medium">
          <a href="#" className="hover:text-blue-600">Tính năng</a>
          <a href="#" className="hover:text-blue-600">Bảng giá</a>
          <a href="#" className="hover:text-blue-600">Khám phá</a>
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25"
          >
            Vào Dashboard
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-sm font-bold mb-8 animate-bounce">
            <Zap size={16} />
            <span>Nền tảng Quản lý AI #1 Việt Nam</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
            Chọn đúng AI cho <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">đúng nhu cầu</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            So sánh, quản lý và tiết kiệm chi phí AI trong một nền tảng duy nhất. Tìm kiếm trợ lý hoàn hảo cho học tập, thiết kế, code và sáng tạo nội dung.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => navigate('/discover')}
              className="w-full sm:w-auto px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-500/30"
            >
              Bắt đầu miễn phí
              <ArrowRight size={20} />
            </button>
            <button className="w-full sm:w-auto px-10 py-4 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl font-bold text-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all">
              Xem Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats/Preview */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: <Target className="text-blue-600" size={40} />, title: "Gợi ý chính xác", desc: "Thuật toán AI giúp bạn tìm đúng công cụ phù hợp 99% nhu cầu." },
            { icon: <ShieldCheck className="text-emerald-500" size={40} />, title: "Tối ưu chi phí", desc: "Theo dõi gói cước, nhắc gia hạn và gợi ý gói tiết kiệm hơn." },
            { icon: <Rocket className="text-orange-500" size={40} />, title: "Quyết định thông minh", desc: "So sánh trực quan ưu nhược điểm giữa các AI hàng đầu." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-16">AI Navigator hoạt động như thế nào?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -z-10 hidden md:block"></div>
          {[
            { step: "01", title: "Chọn nhu cầu", desc: "Học tập, Code, Thiết kế hay Sáng tạo nội dung?" },
            { step: "02", title: "Khám phá AI", desc: "Chúng tôi gợi ý các AI phù hợp nhất cho bạn." },
            { step: "03", title: "Quản lý & Tối ưu", desc: "Theo dõi tất cả trong một trang Dashboard." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-950 flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 ring-8 ring-white dark:ring-slate-950">
                {item.step}
              </div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 dark:text-slate-400">
        <p>© 2024 AI Navigator. All rights reserved. Made for Modern SaaS Creators.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
