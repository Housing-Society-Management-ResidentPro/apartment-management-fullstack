import React from 'react';
import {
    MessageSquare, Star, Calendar, User,
    Mail, Phone, Home, TrendingUp
} from 'lucide-react';
import { useFeedback } from '../../context/FeedbackContext';

export default function AdminFeedbackPage() {
    const { feedbacks } = useFeedback();

    const summaryStats = [
        {
            label: "Total Feedbacks",
            value: feedbacks.length.toString(),
            icon: MessageSquare,
            color: "text-purple-500",
            bg: "bg-purple-50"
        },
        {
            label: "Average Rating",
            value: feedbacks.length > 0
                ? (feedbacks.reduce((acc, curr) => acc + curr.rating, 0) / feedbacks.length).toFixed(1)
                : "0.0",
            icon: Star,
            color: "text-amber-500",
            bg: "bg-amber-50",
            extra: "⭐"
        },
        {
            label: "5-Star Ratings",
            value: feedbacks.filter(f => f.rating === 5).length.toString(),
            icon: Star,
            color: "text-emerald-500",
            bg: "bg-emerald-50",
            stars: true
        },
        {
            label: "Submission Velocity",
            value: feedbacks.length > 0 ? "Active" : "Low",
            icon: TrendingUp,
            color: "text-blue-500",
            bg: "bg-blue-50"
        }
    ];

    const ratingDistribution = [5, 4, 3, 2, 1].map(stars => {
        const count = feedbacks.filter(f => f.rating === stars).length;
        return {
            stars,
            count,
            percentage: feedbacks.length > 0 ? (count / feedbacks.length) * 100 : 0
        };
    });

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <Star
                key={i}
                className={`h-4 w-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`}
            />
        ));
    };

    return (
        <div className="space-y-10 animate-in fade-in duration-700 pb-20">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black text-gray-900 uppercase tracking-widest leading-none mb-3">Resident Feedbacks</h1>
                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Monitor and review feedback submitted by residents to improve community services</p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {summaryStats.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                                <div className="flex items-center gap-2">
                                    <h3 className="text-2xl font-black text-gray-900 leading-none">{stat.value}</h3>
                                    {stat.extra && <span className="text-lg">{stat.extra}</span>}
                                    {stat.stars && (
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, idx) => (
                                                <Star key={idx} className="h-3 w-3 fill-emerald-400 text-emerald-400" />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className={`p-4 ${stat.bg} ${stat.color} rounded-2xl`}>
                                <stat.icon className="h-5 w-5" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Rating Distribution */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 space-y-8">
                <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Rating Distribution</h2>
                <div className="space-y-4">
                    {ratingDistribution.map((item, i) => (
                        <div key={i} className="flex items-center gap-6">
                            <div className="flex items-center gap-1 w-12">
                                <span className="text-sm font-black text-gray-700">{item.stars}</span>
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            </div>
                            <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-amber-400 transition-all duration-1000 rounded-full"
                                    style={{ width: `${item.percentage}%` }}
                                ></div>
                            </div>
                            <span className="text-sm font-black text-gray-700 w-8 text-right">{item.count}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* All Feedbacks */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-10 border-b border-gray-50 bg-gray-50/30">
                    <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">All Feedbacks</h2>
                </div>
                <div className="divide-y divide-gray-50">
                    {feedbacks.map((fb) => (
                        <div key={fb.id} className="p-10 hover:bg-gray-50/30 transition space-y-6">
                            {/* Rating & Date */}
                            <div className="flex justify-between items-center">
                                <div className="flex gap-1">
                                    {renderStars(fb.rating)}
                                    <span className="ml-2 text-sm font-black text-gray-700">{fb.rating}/5</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-400">
                                    <Calendar className="h-3 w-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">{fb.date}</span>
                                </div>
                            </div>

                            {/* Resident Info Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-purple-50/30 rounded-2xl">
                                <div className="flex items-center gap-3">
                                    <User className="h-4 w-4 text-purple-500" />
                                    <div>
                                        <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest">Resident</p>
                                        <p className="text-sm font-black text-gray-800">{fb.name}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail className="h-4 w-4 text-purple-500" />
                                    <div>
                                        <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest">Email</p>
                                        <p className="text-xs font-bold text-gray-600 truncate">{fb.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone className="h-4 w-4 text-purple-500" />
                                    <div>
                                        <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest">Phone</p>
                                        <p className="text-xs font-bold text-gray-600">{fb.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Home className="h-4 w-4 text-purple-500" />
                                    <div>
                                        <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest">Flat Number</p>
                                        <p className="text-sm font-black text-gray-800">{fb.flat}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Feedback Comment */}
                            <div className="space-y-2">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Feedback:</p>
                                <p className="text-sm font-medium text-gray-700 leading-relaxed border-l-4 border-purple-200 pl-6 py-2">
                                    {fb.message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
