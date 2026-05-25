import React, { useState } from 'react';
import { Shield, ArrowRight, MapPin, Building2, ShieldCheck, Dumbbell, Waves, Users, Coffee, Car, Wifi, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#faf5ff] font-sans text-gray-800">
            {/* Header / Navbar */}
            <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-purple-50">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-gradient-to-tr from-purple-600 to-violet-600 p-1.5 rounded-lg shadow-lg shadow-purple-100/50 group-hover:rotate-6 transition-transform">
                            <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg sm:text-xl font-black tracking-tight text-gray-900 leading-none">CommunityHub <span className="text-purple-600">Pro</span></h1>
                            <p className="text-[8px] sm:text-[9px] text-gray-400 font-black uppercase tracking-widest mt-0.5">Enterprise Management</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {['Features', 'Services', 'About', 'Contact'].map((item) => (
                            <Link key={item} to={`/${item.toLowerCase()}`} className="text-xs font-black uppercase tracking-widest text-gray-500 hover:text-purple-600 transition">
                                {item}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Auth Buttons */}
                    <div className="hidden sm:flex items-center gap-3 sm:gap-4">
                        <Link to="/register" className="px-4 sm:px-6 py-2 sm:py-2.5 border-2 border-purple-600 text-purple-600 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest hover:bg-purple-50 transition pro-button">
                            Register
                        </Link>
                        <Link to="/login" className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition shadow-xl shadow-purple-100 pro-button">
                            Sign In
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden p-2 text-gray-600 hover:text-purple-600 transition"
                    >
                        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden bg-white border-t border-purple-50 shadow-lg">
                        <nav className="flex flex-col px-4 py-4 space-y-3">
                            {['Features', 'Services', 'About', 'Contact'].map((item) => (
                                <Link
                                    key={item}
                                    to={`/${item.toLowerCase()}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-xs font-black uppercase tracking-widest text-gray-500 hover:text-purple-600 transition py-2"
                                >
                                    {item}
                                </Link>
                            ))}
                            <div className="flex sm:hidden flex-col gap-3 pt-3 border-t border-purple-50">
                                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2.5 border-2 border-purple-600 text-purple-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-purple-50 transition text-center">
                                    Register
                                </Link>
                                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg shadow-purple-100 text-center">
                                    Sign In
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </header>

            <main className="pt-16 sm:pt-20">
                {/* Hero Section */}
                <section className="relative py-12 sm:py-16 lg:py-20 xl:py-32 overflow-hidden bg-gradient-to-br from-[#faf5ff] via-purple-50/20 to-white">
                    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
                        {/* Hero Image */}
                        <div className="relative animate-in fade-in slide-in-from-left-10 duration-1000 order-2 lg:order-1">
                            <div className="absolute -inset-4 bg-purple-600/5 blur-3xl rounded-full"></div>
                            <img
                                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200"
                                alt="Modern Architecture"
                                className="relative rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(124,58,237,0.15)] w-full object-cover aspect-[4/3] border border-purple-100/20"
                            />
                        </div>

                        {/* Hero Content */}
                        <div className="space-y-6 sm:space-y-8 lg:space-y-10 animate-in fade-in slide-in-from-right-10 duration-1000 order-1 lg:order-2">
                            {/* Stats Row */}
                            {/* Stats Header - Image 1 Reference */}
                            <div className="flex justify-between items-center w-full max-w-lg mb-12">
                                <div className="text-center">
                                    <h3 className="text-3xl font-black text-[#8B5CF6]">200</h3>
                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Total Flats</p>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-3xl font-black text-[#8B5CF6]">156</h3>
                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Flats Booked</p>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-3xl font-black text-[#F59E0B]">44</h3>
                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Flats Available</p>
                                </div>
                            </div>

                            <div className="space-y-4 sm:space-y-6">
                                <div className="inline-flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest flex-wrap">
                                    <span className="bg-purple-50 text-purple-600 px-2 sm:px-3 py-1 rounded-full">Pro Enterprise</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                    <span>78% Occupancy reached</span>
                                </div>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight">
                                    Smart Community <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-violet-600">Management</span> Made Simple
                                </h2>
                                <p className="text-sm sm:text-base lg:text-lg text-gray-500 font-medium leading-relaxed max-w-xl">
                                    A premium enterprise-grade platform designed for modern residential communities.
                                    Elevate security, billing, and communication with CommunityHub Pro.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2 sm:pt-4">
                                <Link to="/register" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-4 sm:py-5 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-[11px] uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl sm:shadow-2xl shadow-purple-200 group pro-button">
                                    Get Started <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition" />
                                </Link>
                                <Link to="/login" className="inline-flex items-center justify-center px-6 sm:px-8 py-4 sm:py-5 bg-white border-2 border-purple-600 text-purple-600 rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-[11px] uppercase tracking-[0.2em] hover:bg-purple-50 transition-all shadow-lg shadow-purple-100/20 pro-button text-center">
                                    Portal Login
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Benefits / Features Overlay Section */}
                <section className="py-16 sm:py-24 lg:py-32 bg-white">
                    <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
                        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-20 space-y-3 sm:space-y-4">
                            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">About Our Apartment Complex</h2>
                            <p className="text-sm sm:text-base text-gray-500 font-medium">Experience luxury living with integrated smart infrastructure</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                            {[
                                {
                                    icon: MapPin,
                                    title: "Prime Location",
                                    color: "from-purple-500 to-violet-600",
                                    desc: "Located in the heart of the city, our complex offers easy access to schools, hospitals, and major IT hubs."
                                },
                                {
                                    icon: Building2,
                                    title: "Modern Architecture",
                                    color: "from-amber-500 to-amber-700",
                                    desc: "20-story architectural marvel with 200 spacious units ranging from 2BHK to 4BHK penthouses."
                                },
                                {
                                    icon: ShieldCheck,
                                    title: "Tier-1 Security",
                                    color: "from-violet-600 to-purple-900",
                                    desc: "AI-driven CCTV surveillance, biometric access, and 24/7 specialized security personnel."
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="group text-center sm:text-left">
                                    <div className={`bg-gradient-to-br ${item.color} text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300 mx-auto sm:mx-0`}>
                                        <item.icon className="h-7 w-7" />
                                    </div>
                                    <h3 className="text-xl font-black text-gray-900 mb-3 tracking-tight">{item.title}</h3>
                                    <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-xs mx-auto sm:mx-0 mb-6">
                                        {item.desc}
                                    </p>
                                    <Link to="/about" className="text-[10px] font-black text-purple-600 uppercase tracking-widest hover:text-purple-800 transition-colors inline-flex items-center gap-2 group-hover:translate-x-1 duration-300">
                                        Learn More <ArrowRight className="h-3 w-3" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Amenities Section */}
                <section className="py-16 sm:py-24 lg:py-32 bg-gradient-to-b from-white to-[#faf5ff]">
                    <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
                        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-20">
                            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">World-Class Amenities</h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                            {[
                                { icon: Dumbbell, title: "Fitness Center", desc: "Top-tier modern gym with global standards" },
                                { icon: Waves, title: "Infinity Pool", desc: "Temperature-controlled Olympic-size pool" },
                                { icon: Users, title: "Community Hall", desc: "Grand multi-purpose space for events" },
                                { icon: Coffee, title: "Resident Lounge", desc: "Executive workspace and coffee bar" },
                                { icon: Car, title: "Smart Parking", desc: "Automated multi-level EV spaces" },
                                { icon: Wifi, title: "Fiber Connectivity", desc: "Ultra-high-speed managed network" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-4 sm:gap-5 lg:gap-6 items-start p-5 sm:p-6 lg:p-8 bg-white rounded-2xl sm:rounded-3xl border border-purple-50 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50 transition-all duration-300">
                                    <div className="bg-purple-50 text-purple-600 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl shrink-0 group-hover:scale-110 transition">
                                        <item.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                                    </div>
                                    <div className="space-y-1 min-w-0">
                                        <h4 className="font-extrabold text-sm sm:text-base text-gray-900">{item.title}</h4>
                                        <p className="text-xs text-gray-500 font-medium leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-16 text-center">
                            <Link to="/services" className="inline-flex items-center gap-3 px-8 py-4 bg-purple-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-purple-100/50 hover:scale-105 active:scale-95 transition-all">
                                View All Services <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-[#2e1065] text-white py-16 sm:py-20 lg:py-24">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-20">
                    <div className="space-y-6 sm:space-y-8">
                        <div className="flex items-center gap-2">
                            <Shield className="h-8 w-8 sm:h-10 sm:w-10 text-purple-400" />
                            <h3 className="text-2xl sm:text-3xl font-black tracking-tighter">CommunityHub <span className="text-purple-400">Pro</span></h3>
                        </div>
                        <p className="text-purple-100/60 text-sm font-medium leading-relaxed">
                            Next-generation community management for premium residential complexes. Security, transparency, and luxury at your fingertips.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-black text-white mb-6 sm:mb-8 uppercase tracking-widest text-[10px]">Quick Access</h4>
                        <ul className="space-y-3 sm:space-y-4 text-xs font-black uppercase tracking-widest text-purple-200/60">
                            {['Features', 'Services', 'About', 'Contact'].map(link => (
                                <li key={link}><Link to={`/${link.toLowerCase()}`} className="hover:text-amber-400 transition cursor-pointer">{link}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-black text-white mb-6 sm:mb-8 uppercase tracking-widest text-[10px]">Role Portals</h4>
                        <ul className="space-y-3 sm:space-y-4 text-xs font-black uppercase tracking-widest text-purple-200/60">
                            <li className="hover:text-amber-400 transition cursor-pointer">Resident Portal</li>
                            <li className="hover:text-purple-400 transition cursor-pointer">Admin Console</li>
                            <li className="hover:text-violet-400 transition cursor-pointer">Security Desk</li>
                        </ul>
                    </div>
                    <div className="space-y-6 sm:space-y-8">
                        <h4 className="font-black text-white mb-6 sm:mb-8 uppercase tracking-widest text-[10px]">Contact Us</h4>
                        <div className="bg-white/5 p-5 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-white/10 group hover:border-purple-500/30 transition">
                            <p className="text-[10px] font-black text-purple-500/60 uppercase tracking-widest mb-1">Corporate Support</p>
                            <p className="text-base sm:text-lg font-black text-white break-all">support@communityhub.pro</p>
                        </div>
                    </div>
                </div>
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mt-12 sm:mt-16 lg:mt-20 pt-8 sm:pt-10 border-t border-white/5 text-center text-[10px] text-gray-500 font-black uppercase tracking-[0.4em]">
                    &copy; 2026 CommunityHub Pro. Built with Professionalism.
                </div>
            </footer>
        </div>
    );
}
