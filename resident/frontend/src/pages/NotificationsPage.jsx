import React from 'react';
import { useNotifications } from '../context/NotificationContext';
import { Bell, Trash2, CheckCheck, Inbox, AlertCircle, Info, ShieldCheck } from 'lucide-react';

export default function NotificationsPage({ userRole = "Resident" }) {
    const { notifications, markAsRead, markAllAsRead, clearNotifications, loading } = useNotifications();

    // Notifications are already filtered by role from the NotificationContext

    const getIcon = (type) => {
        switch (type) {
            case 'ALERT': return <AlertCircle className="h-5 w-5 text-rose-500" />;
            case 'SUCCESS': return <ShieldCheck className="h-5 w-5 text-emerald-500" />;
            default: return <Info className="h-5 w-5 text-indigo-500" />;
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 p-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Intel Center</h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Manage your system alerts and property updates</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => markAllAsRead()}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:border-indigo-600 transition-all"
                    >
                        <CheckCheck className="h-4 w-4" /> Mark All Read
                    </button>
                    <button
                        onClick={() => typeof clearNotifications === 'function' && clearNotifications()}
                        className="flex items-center gap-2 px-5 py-2.5 bg-rose-50 border border-rose-100 rounded-2xl text-[10px] font-black text-rose-600 uppercase tracking-widest hover:bg-rose-100 transition-all"
                    >
                        <Trash2 className="h-4 w-4" /> Clear All
                    </button>
                </div>
            </div>

            {/* Notification List */}
            <div className="bg-white/70 backdrop-blur-xl border border-slate-100 rounded-[2.5rem] shadow-sm overflow-hidden">
                {!notifications || notifications.length === 0 ? (
                    <div className="py-32 text-center flex flex-col items-center">
                        <div className="h-20 w-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mb-6">
                            <Inbox className="h-10 w-10 text-slate-200" />
                        </div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Inbox Clean</h3>
                        <p className="text-xs text-slate-400 mt-2 font-bold uppercase tracking-widest opacity-60">No new intel at this moment</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-50">
                        {notifications.map((notif) => (
                            <div
                                key={notif.id}
                                onClick={() => markAsRead(notif.id)}
                                className={`group p-8 flex items-start gap-6 transition-all cursor-pointer hover:bg-slate-50/50 ${!notif.isRead ? 'bg-indigo-50/20' : ''}`}
                            >
                                <div className={`p-4 rounded-2xl ${!notif.isRead ? 'bg-white shadow-sm ring-1 ring-slate-100' : 'bg-slate-50'}`}>
                                    {getIcon(notif.type)}
                                </div>

                                <div className="flex-1 min-w-0 pt-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className={`text-[9px] font-black px-2.5 py-1 rounded-lg uppercase tracking-[0.15em] ${notif.priority === 'HIGH' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
                                            }`}>
                                            {notif.priority || 'NORMAL'} PRIORITY
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{notif.timestamp || 'Today'}</span>
                                    </div>
                                    <h4 className="text-[13px] font-black text-slate-900 mb-1 uppercase tracking-tight leading-tight group-hover:text-indigo-600 transition-colors">
                                        {notif.message}
                                    </h4>
                                    <p className="text-xs text-slate-500 font-medium opacity-80 leading-relaxed">System Update: Status protocol verified on database node.</p>
                                </div>

                                {!notif.isRead && (
                                    <div className="h-2.5 w-2.5 rounded-full bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.5)] mt-4"></div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
