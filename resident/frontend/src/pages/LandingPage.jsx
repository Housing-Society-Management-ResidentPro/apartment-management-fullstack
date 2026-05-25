import React, { useState } from 'react';
import {
    Shield, ArrowRight, MapPin, Building2, ShieldCheck, Dumbbell, Waves, Users, Coffee, Car, Wifi, Menu, X,
    LayoutDashboard, Key, CreditCard, Bell, Zap, Smartphone, Box, Cpu, Globe, Lock, Sparkles,
    Mail, Phone, Clock, Twitter, Linkedin, Facebook, Instagram, Send, Eye, Target, Award, Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNotifications } from '../context/NotificationContext';

export default function LandingPage() {
    const { addNotification } = useNotifications();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Trigger notification to Admin ONLY
            await addNotification({
                title: 'New Web Inquiry',
                message: `${formData.firstName} ${formData.lastName} sent a message from the landing page.`,
                type: 'ANNOUNCEMENT',
                targetRole: 'Admin'
            });

            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({ firstName: '', lastName: '', email: '', message: '' });
            setTimeout(() => setSubmitStatus(null), 5000);
        } catch (err) {
            console.error("Failed to send notification:", err);
            setIsSubmitting(false);
        }
    };

    const features = [
        { title: "Smart Gate Management", desc: "AI-powered visitor entry with digital QR passes.", icon: ShieldCheck, color: "text-purple-600", bg: "bg-purple-50" },
        { title: "Centralized Billing", desc: "Pay maintenance and utility fees with one-click.", icon: CreditCard, color: "text-violet-600", bg: "bg-violet-50" },
        { title: "Community Social", desc: "Verified resident-only forum for discussions.", icon: Users, color: "text-amber-600", bg: "bg-amber-50" },
        { title: "Maintenance Desk", desc: "Direct integration with facility managers.", icon: Zap, color: "text-purple-500", bg: "bg-purple-50" },
        { title: "Digital Marketplace", desc: "Exclusive resident-to-resident marketplace.", icon: Box, color: "text-indigo-600", bg: "bg-indigo-50" },
        { title: "Smart Home Integration", desc: "Connect your smart devices to the community hub.", icon: Cpu, color: "text-emerald-600", bg: "bg-emerald-50" }
    ];

    const services = [
        { label: "Concierge Services", icon: ShieldCheck, desc: "24/7 dedicated assistance for residents.", tag: "24/7", color: "text-rose-600", bg: "bg-rose-50" },
        { label: "Elite Recreation", icon: Waves, desc: "Access to infinity pool and luxury spa.", tag: "Premium", color: "text-cyan-600", bg: "bg-cyan-50" },
        { label: "Smart Connectivity", icon: Wifi, desc: "Ultra-high-speed managed fiber network.", tag: "Included", color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Valet & EV Parking", icon: Car, desc: "Automated parking with EV stations.", tag: "Smart", color: "text-emerald-600", bg: "bg-emerald-50" }
    ];

    return (
        <div className="min-h-screen bg-[#faf5ff] font-sans text-gray-800 scroll-smooth">
            {/* Header / Navbar */}
            <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-purple-50">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex justify-between items-center">
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 group">
                        <div className="bg-gradient-to-tr from-purple-600 to-violet-600 p-1.5 rounded-lg shadow-lg shadow-purple-100/50 group-hover:rotate-6 transition-transform">
                            <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg sm:text-xl font-black tracking-tight text-gray-900 leading-none text-left">CommunityHub <span className="text-purple-600">Pro</span></h1>
                            <p className="text-[8px] sm:text-[9px] text-gray-400 font-black uppercase tracking-widest mt-0.5 text-left">Enterprise Management</p>
                        </div>
                    </button>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {['Features', 'Services', 'About', 'Contact'].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase())}
                                className="text-xs font-black uppercase tracking-widest text-gray-500 hover:text-purple-600 transition"
                            >
                                {item}
                            </button>
                        ))}
                    </nav>

                    {/* Desktop Auth Buttons */}
                    <div className="hidden sm:flex items-center gap-3 sm:gap-4">
                        <Link to="/register" className="px-4 sm:px-6 py-2 sm:py-2.5 border-2 border-purple-600 text-purple-600 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest hover:bg-purple-50 transition pro-button font-bold">
                            Register
                        </Link>
                        <Link to="/login" className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition shadow-xl shadow-purple-100 pro-button font-bold">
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
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item.toLowerCase())}
                                    className="text-xs font-black uppercase tracking-widest text-gray-500 hover:text-purple-600 transition py-2 text-left"
                                >
                                    {item}
                                </button>
                            ))}
                            <div className="flex sm:hidden flex-col gap-3 pt-3 border-t border-purple-50">
                                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2.5 border-2 border-purple-600 text-purple-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-purple-50 transition text-center font-bold">
                                    Register
                                </Link>
                                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg shadow-purple-100 text-center font-bold">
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
                        <div className="relative animate-in fade-in slide-in-from-left-10 duration-1000 order-2 lg:order-1">
                            <div className="absolute -inset-4 bg-purple-600/5 blur-3xl rounded-full"></div>
                            <img
                                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200"
                                alt="Modern Architecture"
                                className="relative rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(124,58,237,0.15)] w-full object-cover aspect-[4/3] border border-purple-100/20"
                            />
                        </div>

                        <div className="space-y-6 sm:space-y-8 lg:space-y-10 animate-in fade-in slide-in-from-right-10 duration-1000 order-1 lg:order-2">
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

                {/* About Section */}
                <section id="about" className="py-24 sm:py-32 bg-white">
                    <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
                        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">Our Legacy & Vision</h2>
                            <p className="text-base text-gray-500 font-medium leading-relaxed">
                                Pioneering the future of community management through innovation and architectural excellence.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div className="space-y-10">
                                <div className="inline-flex items-center gap-3 text-[10px] font-black text-purple-600 uppercase tracking-[0.2em] bg-purple-50 px-5 py-2.5 rounded-full">
                                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-pulse"></span>
                                    Established 2012
                                </div>
                                <h2 className="text-4xl font-black text-gray-900 leading-tight">Built by Visionaries for Modern Living</h2>
                                <p className="text-lg text-gray-500 font-medium leading-relaxed">
                                    CommunityHub Pro powers over 500 premium societies across the country, managing billions in transactions and millions of visitor entries annually.
                                </p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                                    {[
                                        { val: "100k+", label: "Residents" },
                                        { val: "500+", label: "Societies" },
                                        { val: "99.9%", label: "Uptime" },
                                        { val: "24/7", label: "Support" }
                                    ].map((s, i) => (
                                        <div key={i}>
                                            <p className="text-3xl font-black text-purple-600 mb-1">{s.val}</p>
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{s.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative group">
                                <div className="absolute -inset-6 bg-purple-600/5 blur-3xl rounded-[3rem]"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
                                    className="relative rounded-[3rem] shadow-2xl border border-purple-50 group-hover:scale-[1.02] transition-transform duration-700"
                                    alt="About Hub"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-24 sm:py-32 bg-[#fdfaff]">
                    <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
                        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
                            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">Enterprise Features</h2>
                            <p className="text-base text-gray-500 font-medium">Elevate your living experience with our intelligent toolkit.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {features.map((f, i) => (
                                <div key={i} className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-purple-100/50 hover:border-purple-300 transition-all duration-500 group flex flex-col items-start h-full">
                                    <div className={`${f.bg} ${f.color} p-5 rounded-2xl mb-8 group-hover:scale-110 transition-transform duration-500`}>
                                        <f.icon className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{f.title}</h3>
                                    <p className="text-gray-500 text-base font-medium leading-relaxed mb-8 flex-grow">{f.desc}</p>
                                    <Link to="/register" className="inline-flex items-center gap-3 text-[11px] font-black text-purple-600 uppercase tracking-widest hover:gap-5 transition-all">
                                        View Details <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="py-24 sm:py-32 bg-white">
                    <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
                        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
                            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">Luxury Services</h2>
                            <p className="text-base text-gray-500 font-medium">Curated selection of premium services for your comfort.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {services.map((s, i) => (
                                <div key={i} className="bg-white p-8 rounded-[2rem] border border-purple-50 hover:border-purple-200 hover:shadow-2xl hover:shadow-purple-100/30 transition-all duration-500 group relative flex flex-col items-center text-center">
                                    <div className={`${s.bg} ${s.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform`}>
                                        <s.icon className="h-8 w-8" />
                                    </div>
                                    <div className="absolute top-6 right-6">
                                        <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 bg-purple-50 text-purple-600 rounded-full border border-purple-100/50">
                                            {s.tag}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-black text-gray-900 mb-4 tracking-tight">{s.label}</h3>
                                    <p className="text-gray-400 text-sm font-medium leading-relaxed flex-grow">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-24 sm:py-32 bg-[#faf5ff] relative overflow-hidden">
                    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            <div className="lg:col-span-5 space-y-8">
                                <div className="space-y-6">
                                    <h2 className="text-4xl sm:text-6xl font-black text-gray-900 tracking-tight">Get in Touch</h2>
                                    <p className="text-lg text-gray-500 font-medium leading-relaxed">
                                        Have questions about our enterprise solutions? Our advisory team is here to assist you 24/7.
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { label: "Email Support", val: "support@communityhub.pro", icon: Mail },
                                        { label: "Direct Line", val: "+1 (800) HUB-PRO-99", icon: Phone },
                                        { label: "Address", val: "Enterprise Towers, Block 4, Cyber City", icon: MapPin }
                                    ].map((item, i) => (
                                        <div key={i} className="bg-white p-6 rounded-2xl border border-purple-100/50 flex items-start gap-4">
                                            <div className="bg-purple-50 text-purple-600 p-2 rounded-lg"><item.icon className="h-4 w-4" /></div>
                                            <div>
                                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{item.label}</p>
                                                <p className="text-sm font-bold text-gray-700">{item.val}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:col-span-7">
                                <div className="bg-white p-8 sm:p-12 rounded-[3rem] border border-purple-100/50 shadow-2xl shadow-purple-100/40 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                                    <div className="relative z-10 space-y-10">
                                        <div className="space-y-4">
                                            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Inquiry & Feedback</h2>
                                            <p className="text-gray-500 font-medium leading-relaxed">
                                                Fill out the form below and our team will get back to you within 15 minutes.
                                            </p>
                                        </div>
                                        <form className="space-y-6" onSubmit={handleSubmit}>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                <div className="space-y-2 text-left">
                                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">First Name</label>
                                                    <input
                                                        type="text"
                                                        name="firstName"
                                                        value={formData.firstName}
                                                        onChange={handleInputChange}
                                                        required
                                                        placeholder="John"
                                                        className="w-full p-4 bg-[#faf5ff] border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-purple-200 transition outline-none"
                                                    />
                                                </div>
                                                <div className="space-y-2 text-left">
                                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Last Name</label>
                                                    <input
                                                        type="text"
                                                        name="lastName"
                                                        value={formData.lastName}
                                                        onChange={handleInputChange}
                                                        required
                                                        placeholder="Doe"
                                                        className="w-full p-4 bg-[#faf5ff] border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-purple-200 transition outline-none"
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2 text-left">
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Email Address</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder="john@example.com"
                                                    className="w-full p-4 bg-[#faf5ff] border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-purple-200 transition outline-none"
                                                />
                                            </div>
                                            <div className="space-y-2 text-left">
                                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Message</label>
                                                <textarea
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder="How can we help?"
                                                    rows={5}
                                                    className="w-full p-4 bg-[#faf5ff] border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-purple-200 transition outline-none resize-none"
                                                ></textarea>
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className={`w-full py-5 ${isSubmitting ? 'bg-gray-400' : 'bg-gradient-to-r from-purple-600 to-violet-600'} text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-purple-100 flex items-center justify-center gap-4 hover:scale-105 transition active:scale-95 group/btn`}
                                            >
                                                {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                            </button>

                                            {submitStatus === 'success' && (
                                                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                                                    Message sent successfully! We'll be in touch.
                                                </div>
                                            )}
                                        </form>
                                    </div>
                                </div>
                            </div>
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
                                <li key={link}><button onClick={() => scrollToSection(link.toLowerCase())} className="hover:text-amber-400 transition cursor-pointer font-bold">{link}</button></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-black text-white mb-6 sm:mb-8 uppercase tracking-widest text-[10px]">Role Portals</h4>
                        <ul className="space-y-3 sm:space-y-4 text-xs font-black uppercase tracking-widest text-purple-200/60">
                            <li className="hover:text-amber-400 transition cursor-pointer font-bold">Resident Portal</li>
                            <li className="hover:text-purple-400 transition cursor-pointer font-bold">Admin Console</li>
                            <li className="hover:text-violet-400 transition cursor-pointer font-bold">Security Desk</li>
                        </ul>
                    </div>
                    <div className="space-y-6 sm:space-y-8">
                        <h4 className="font-black text-white mb-6 sm:mb-8 uppercase tracking-widest text-[10px]">Contact Us</h4>
                        <div className="bg-white/5 p-5 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-white/10 group hover:border-purple-500/30 transition text-left">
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
