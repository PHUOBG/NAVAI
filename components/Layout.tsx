
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Compass, CreditCard, BarChart3, Settings, Menu, X, Sun, Moon, LogIn } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Tổng quan', path: '/dashboard' },
    { icon: <Compass size={20} />, label: 'Tìm kiếm AI', path: '/discover' },
    { icon: <CreditCard size={20} />, label: 'Gia hạn', path: '/subscriptions' },
    { icon: <BarChart3 size={20} />, label: 'So sánh', path: '/compare' },
    { icon: <BarChart3 size={20} />, label: 'AI Battle Arena', path: '/arena' },
    { icon: <CreditCard size={20} />, label: 'Bảng giá', path: '/pricing' },
    { icon: <Settings size={20} />, label: 'Quản lý nhóm', path: '/team' },
    { icon: <Settings size={20} />, label: 'Cài đặt', path: '/settings' },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative transition-colors duration-300">
      {/* Nền gradient động */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-blue-300 animate-gradient-move opacity-90" style={{backgroundSize:'200% 200%'}} />
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-200 rounded-full blur-3xl opacity-40 animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400 rounded-full blur-3xl opacity-30 animate-pulse-slow" />
      </div>
      {/* Sidebar - Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/90 dark:bg-slate-900/90 border-r border-slate-200 dark:border-slate-800 transition-transform shadow-2xl shadow-blue-200/40 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:static backdrop-blur-xl`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-xl text-blue-600 dark:text-blue-400">
              <Compass className="animate-pulse" />
              <span>AI Navigator</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden">
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 px-4 py-2 space-y-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-200 dark:border-slate-800">
            <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                JD
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold truncate">John Doe</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Pro Member</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        <header className="h-16 flex items-center justify-between px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 lg:px-8">
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden text-slate-600 dark:text-slate-400">
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => navigate('/')} className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-900 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity">
              <LogIn size={18} />
              <span>Đăng xuất</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-10 rounded-3xl shadow-xl shadow-blue-100/40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl transition-all duration-500">
          {children}
        </main>
      </div>
      {/* Hiệu ứng động cho nền */}
      <style>{`
        @keyframes gradient-move {
          0% {background-position:0% 50%}
          50% {background-position:100% 50%}
          100% {background-position:0% 50%}
        }
        .animate-gradient-move {animation: gradient-move 12s ease-in-out infinite;}
        .animate-pulse-slow {animation: pulse 6s cubic-bezier(.4,0,.6,1) infinite;}
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
};

export default Layout;
