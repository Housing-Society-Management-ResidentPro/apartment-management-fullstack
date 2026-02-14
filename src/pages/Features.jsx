import React from 'react';
import {
    LayoutDashboard, Key, CreditCard, Users,
    Bell, ShieldCheck, Zap, Smartphone, ArrowRight, ArrowLeft,
    Box, Cpu, Globe, Lock, Shield, Sparkles
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function FeaturesPage() {
    const navigate = useNavigate();

    const features = [
        {
            title: "Smart Gate Management",
            desc: "AI-powered visitor entry with digital QR passes and instant resident notifications for seamless security.",
            icon: ShieldCheck,
            color: "text-purple-600",
            bg: "bg-purple-50"
        },
        {
            title: "Centralized Billing",
            desc: "Pay maintenance, clubhouse, and utility fees with one-click automated payments and digital receipts.",
            icon: CreditCard,
            color: "text-violet-600",
            bg: "bg-violet-50"
        },
        {
            title: "Community Social",
            desc: "Verified resident-only forum for discussions, announcements, and coordination of local events.",
            icon: Users,
            color: "text-amber-600",
            bg: "bg-amber-50"
        },
        {
            title: "Maintenance Desk",
            desc: "Direct integration with facility managers for rapid response and tracking of repair requests.",
            icon: Zap,
            color: "text-purple-500",
            bg: "bg-purple-50"
        },
        {
            title: "Digital Marketplace",
            desc: "Exclusive resident-to-resident marketplace for selling, buying, or trading items within the community.",
            icon: Box,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        },
        {
            title: "Smart Home Integration",
            desc: "Connect your smart devices to the community hub for centralized control and automated energy saving.",
            icon: Cpu,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            title: "Global Connectivity",
            desc: "High-speed community-wide Wi-Fi and fiber optics ensuring you are always connected at the highest speeds.",
            icon: Globe,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            title: "Privacy First",
            desc: "Military-grade encryption for all resident data and communication, ensuring your privacy is never compromised.",
            icon: Lock,
            color: "text-red-500",
            bg: "bg-red-50"
        },
        {
            title: "VIP Concierge",
            desc: "24/7 digital concierge services for booking amenities, services, and local attractions on the go.",
            icon: Sparkles,
            color: "text-yellow-600",
            bg: "bg-yellow-50"
        }
    ];

    return (
        <div className="min-h-screen bg-[#faf5ff] font-sans">
            <header className="py-24 bg-gradient-to-br from-purple-600 to-violet-800 text-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 mb-10 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition border border-white/20"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </button>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight">Enterprise Features</h1>
                    <p className="text-lg sm:text-xl text-purple-100/80 max-w-3xl font-medium leading-relaxed">
                        Discover the full suite of intelligent tools designed to elevate your living experience and streamline community operations.
                    </p>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-400/10 rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2"></div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-24 sm:py-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <div key={i} className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-purple-100/50 hover:border-purple-300 hover:shadow-[0_20px_50px_-12px_rgba(139,92,246,0.15)] transition-all duration-500 group flex flex-col items-start h-full">
                            <div className={`${f.bg} ${f.color} p-5 rounded-2xl mb-8 group-hover:scale-110 transition-transform duration-500`}>
                                <f.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{f.title}</h3>
                            <p className="text-gray-500 text-base font-medium leading-relaxed mb-8 flex-grow">
                                {f.desc}
                            </p>
                            <Link to="/register" className="inline-flex items-center gap-3 text-[11px] font-black text-purple-600 uppercase tracking-widest hover:gap-5 transition-all group-hover:text-purple-700">
                                View Details <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <div className="inline-block p-1 bg-gradient-to-r from-purple-600 to-violet-600 rounded-[2rem]">
                        <Link to="/register" className="block px-10 py-5 bg-white rounded-[1.9rem] text-[11px] font-black text-purple-600 uppercase tracking-[0.2em] hover:bg-transparent hover:text-white transition-all duration-300">
                            Explore All Features
                        </Link>
                    </div>
                </div>
            </main>

            {/* CTA Section */}
            <section className="bg-white py-24">
                <div className="max-w-5xl mx-auto px-6 text-center space-y-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full text-[10px] font-black text-purple-600 uppercase tracking-widest">
                        <Sparkles className="h-3 w-3" /> Ready to upgrade?
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">Experience CommunityHub Pro Today</h2>
                    <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">
                        Join hundreds of premium residential complexes already using our platform to redefine community living.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Link to="/register" className="px-10 py-5 bg-purple-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-purple-200 hover:scale-105 transition active:scale-95">
                            Get Started Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
