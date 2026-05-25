import React, { useState } from 'react';
import {
    LayoutDashboard, Users, CreditCard,
    MessageSquare, Key, Bell, Search,
    LogOut, Settings, Menu, X,
    ShieldCheck, Activity, User, Grid,
    TrendingUp, Briefcase, ClipboardList, ThumbsUp,
    AlertCircle, Palette, Check
} from 'lucide-react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext';
import { useUser } from '../../context/UserContext';

export default function DashboardLayout({ children, userRole = "Resident" }) {
    const { notifications, unreadCount, markAsRead, deleteNotification } = useNotifications();
    const { userData } = useUser();
    const location = useLocation();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);

    // Notifications are already filtered by role from the NotificationContext

    const menuItems = {
        Resident: [
            { icon: User, label: 'Resident Profile', path: '/profile' },
            { icon: Grid, label: 'Amenities', path: '/amenities' },
            { icon: CreditCard, label: 'Payments', path: '/billing' },
            { icon: MessageSquare, label: 'Feedback', path: '/feedback' },
        ],
        Admin: [
            { icon: LayoutDashboard, label: 'Facility Usage', path: '/admin' },
            { icon: ShieldCheck, label: 'Visitor Logs', path: '/admin/visitors' },
            { icon: AlertCircle, label: 'Complaints', path: '/admin/complaints' },
            { icon: TrendingUp, label: 'Expense Trends', path: '/admin/expenses' },
            { icon: Briefcase, label: 'Budget Tools', path: '/admin/budget' },
            { icon: ThumbsUp, label: 'Feedbacks', path: '/admin/feedback' },
        ],
        Security: [
            { icon: ShieldCheck, label: 'Gate Control', path: '/security' },
        ]
    };

    const currentMenu = menuItems[userRole] || menuItems.Resident;

    const handleLogout = () => {
        navigate('/login');
    };

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    return (
        <div className="flex h-screen overflow-hidden bg-[var(--layout-bg)] antialiased">
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/10 backdrop-blur-sm z-40 lg:hidden"
                    onClick={closeSidebar}
                ></div>
            )}

            {/* Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 transform transition-all duration-500 ease-in-out border-r border-slate-200 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
                style={{ backgroundColor: 'var(--surface)' }}>

                {/* Close button for mobile */}
                <button
                    onClick={closeSidebar}
                    className="lg:hidden absolute top-6 right-6 p-2 text-slate-400 hover:text-indigo-600 rounded-xl transition-all"
                >
                    <X className="h-6 w-6" />
                </button>

                {/* Logo Section */}
                <div className="flex items-center gap-4 mb-12 px-8 pt-10 cursor-pointer" onClick={() => navigate('/')}>
                    <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
                        <ShieldCheck className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h2 className="text-sm font-extrabold uppercase tracking-tight text-slate-900 leading-none mb-1.5">Prestige Hub</h2>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Management</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1.5 overflow-y-auto px-5">
                    {currentMenu.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={closeSidebar}
                                className={`flex items-center gap-3.5 px-6 py-4 rounded-2xl transition-all duration-200 group relative ${isActive
                                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                            >
                                <item.icon className={`h-5 w-5 transition-all ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-600'}`} />
                                <span className="text-[11px] font-bold uppercase tracking-wider">{item.label}</span>

                                {isActive && (
                                    <div className="absolute left-0 w-1 h-6 bg-indigo-600 rounded-r-full"></div>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Actions */}
                <div className="pt-8 mt-8 border-t border-slate-100 space-y-2 px-5 mb-10">
                    {(() => {
                        const settingsPath = userRole === "Admin" ? "/admin/settings" : userRole === "Security" ? "/security/settings" : "/settings";
                        const isSettingsActive = location.pathname === settingsPath;
                        return (
                            <button
                                onClick={() => navigate(settingsPath)}
                                className={`flex items-center gap-3.5 px-6 py-4 w-full transition-all rounded-2xl group ${isSettingsActive
                                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                            >
                                <Settings className={`h-5 w-5 transition-all ${isSettingsActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-600'}`} />
                                <span className="text-[11px] font-bold uppercase tracking-wider">Settings</span>
                            </button>
                        );
                    })()}

                    <div className="mt-4 flex items-center gap-4 px-6 py-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                        <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                        <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-widest">Secure Active</span>
                    </div>
                </div>
            </aside>

            {/* Main Workspace */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-100 flex items-center justify-between shrink-0 px-8 lg:px-12 z-20">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2.5 transition-all rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-white"
                        >
                            <Menu className="h-5 w-5" />
                        </button>

                        <div className="relative group hidden sm:block w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search Intel..."
                                className="w-full h-11 pl-12 pr-4 bg-slate-50 border-transparent rounded-xl text-xs font-semibold focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 outline-none transition-all placeholder:text-slate-300"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <button
                                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                                className="relative p-2.5 transition-all bg-white rounded-xl border border-slate-200 text-slate-500 hover:border-indigo-200 hover:text-indigo-600"
                            >
                                <Bell className={`h-5 w-5 ${unreadCount > 0 ? 'text-indigo-600' : 'text-slate-400'}`} />
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-[9px] font-bold flex items-center justify-center rounded-full ring-2 ring-white">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* Notification Dropdown */}
                            {isNotificationOpen && (
                                <div className="absolute right-0 top-full mt-4 w-96 bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="flex items-center justify-between mb-6 border-b border-slate-50 pb-4">
                                        <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Notifications</h3>
                                        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-px font-bold rounded-lg uppercase">
                                            {unreadCount} New
                                        </span>
                                    </div>

                                    <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                                        {notifications.length === 0 ? (
                                            <div className="py-10 text-center text-slate-300">
                                                <Activity className="h-8 w-8 mx-auto mb-2 opacity-20" />
                                                <p className="text-[10px] font-bold uppercase tracking-widest">No alerts</p>
                                            </div>
                                        ) : (
                                            notifications.map((notif) => (
                                                <div
                                                    key={notif.id}
                                                    className={`p-4 rounded-2xl border transition-all ${!notif.isRead ? 'bg-indigo-50/30 border-indigo-100' : 'bg-slate-50 border-transparent opacity-60'}`}
                                                >
                                                    <div className="flex items-start gap-3">
                                                        <div
                                                            className={`p-2 rounded-lg cursor-pointer flex-shrink-0 ${!notif.isRead
                                                                ? (notif.type === 'SUCCESS' ? 'bg-emerald-500 text-white' : notif.type === 'ALERT' ? 'bg-rose-500 text-white' : 'bg-indigo-600 text-white')
                                                                : 'bg-slate-200 text-slate-400'}`}
                                                            onClick={() => {
                                                                markAsRead(notif.id);
                                                                setIsNotificationOpen(false);
                                                                if (userRole === "Admin" && notif.type === 'ALERT') navigate('/admin/complaints');
                                                            }}
                                                        >
                                                            {notif.type === 'SUCCESS' ? <ShieldCheck className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
                                                        </div>
                                                        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => { markAsRead(notif.id); setIsNotificationOpen(false); }}>
                                                            <div className="flex justify-between items-start mb-0.5">
                                                                <h4 className="text-[10px] font-extrabold text-slate-900 uppercase truncate">
                                                                    {notif.type === 'SUCCESS' ? 'System Intel' : 'Alert'}
                                                                </h4>
                                                                <span className="text-[8px] font-bold text-slate-400">{notif.timestamp}</span>
                                                            </div>
                                                            <p className="text-[10px] text-slate-600 font-medium line-clamp-2 leading-relaxed">{notif.message}</p>
                                                        </div>
                                                        {/* Delete button */}
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id); }}
                                                            className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full text-slate-300 hover:bg-rose-100 hover:text-rose-500 transition-all text-xs font-bold"
                                                            title="Delete notification"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>

                                    {notifications.length > 0 && (
                                        <button
                                            onClick={() => {
                                                if (userRole === "Admin") navigate('/admin/complaints');
                                                setIsNotificationOpen(false);
                                            }}
                                            className="w-full mt-4 py-3 text-[10px] font-black text-indigo-600 hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest"
                                        >
                                            View Intel Center
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>

                        {/* User Profile */}
                        <div className="relative group z-50">
                            {(() => {
                                const roleData = userData?.[userRole] || {};
                                const name = roleData.fullName || (userRole === 'Admin' ? 'Admin Hub' : userRole === 'Security' ? 'Security Chief' : 'Parthiban');
                                const sub = roleData.sub || (userRole === 'Admin' ? 'Admin' : userRole === 'Security' ? 'GT-01' : 'A-101');
                                const role = roleData.role || (userRole === 'Admin' ? 'System Admin' : userRole === 'Security' ? 'Chief Marshal' : 'Elite Resident');
                                const email = roleData.email || '';
                                const profileImage = roleData.profileImage || null;
                                const initial = name.charAt(0).toUpperCase();

                                return (
                                    <>
                                        <button className="flex items-center gap-3.5 pl-3 py-1.5 pr-1.5 rounded-2xl hover:bg-slate-50 transition-all text-left">
                                            <div className="hidden sm:block text-right">
                                                <h3 className="text-[11px] font-black text-slate-900 uppercase">{name}</h3>
                                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{sub}</p>
                                            </div>
                                            <div className="h-10 w-10 rounded-xl overflow-hidden flex items-center justify-center text-white text-sm font-black shadow-md bg-indigo-600">
                                                {profileImage
                                                    ? <img src={profileImage} alt="profile" className="w-full h-full object-cover" />
                                                    : initial
                                                }
                                            </div>
                                        </button>

                                        {/* Dropdown Menu */}
                                        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-3xl p-3 shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right scale-95 group-hover:scale-100">
                                            <div className="p-4 mb-2 bg-slate-50 rounded-2xl flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center text-white text-sm font-black shadow-md bg-indigo-600">
                                                    {profileImage
                                                        ? <img src={profileImage} alt="profile" className="w-full h-full object-cover" />
                                                        : initial
                                                    }
                                                </div>
                                                <div>
                                                    <h4 className="text-xs font-black text-slate-900 uppercase mb-0.5">{name}</h4>
                                                    <p className="text-[10px] font-medium text-slate-400 mb-1">{email}</p>
                                                    <span className="px-2.5 py-1 text-[8px] font-black bg-indigo-600 text-white rounded-lg uppercase tracking-widest">
                                                        {role}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="space-y-1">
                                                {(() => {
                                                    const settingsPath = userRole === "Admin" ? "/admin/settings" : userRole === "Security" ? "/security/settings" : "/settings";
                                                    return (
                                                        <>
                                                            <button onClick={() => navigate(settingsPath)} className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all uppercase tracking-wider">
                                                                <User className="h-4 w-4" /> Profile
                                                            </button>
                                                            <button onClick={() => navigate(settingsPath)} className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all uppercase tracking-wider">
                                                                <Settings className="h-4 w-4" /> System
                                                            </button>
                                                        </>
                                                    );
                                                })()}
                                                <div className="h-px bg-slate-50 my-2 mx-2"></div>
                                                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-all uppercase tracking-wider">
                                                    <LogOut className="h-4 w-4" /> Logout
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-8 sm:p-10">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
