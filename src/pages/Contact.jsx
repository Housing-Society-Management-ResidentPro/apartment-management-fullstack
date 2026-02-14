import React from 'react';
import {
    Mail, Phone, MapPin,
    MessageSquare, Send, ArrowRight,
    Globe, Clock, ArrowLeft, Twitter, Linkedin, Facebook, Instagram
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ContactPage() {
    const navigate = useNavigate();

    const contactGroups = [
        {
            title: "Contact Details",
            icon: Phone,
            items: [
                { label: "Email Support", val: "support@communityhub.pro", icon: Mail },
                { label: "Direct Line", val: "+1 (800) HUB-PRO-99", icon: Phone },
                { label: "Address", val: "Enterprise Towers, Block 4, Cyber City", icon: MapPin }
            ],
            bg: "bg-purple-50",
            color: "text-purple-600"
        },
        {
            title: "Support Hours",
            icon: Clock,
            items: [
                { label: "Weekdays", val: "9:00 AM - 9:00 PM", icon: Clock },
                { label: "Weekends", val: "10:00 AM - 6:00 PM", icon: Clock },
                { label: "Emergency", val: "24/7 Digital Concierge", icon: Globe }
            ],
            bg: "bg-violet-50",
            color: "text-violet-600"
        },
        {
            title: "Social Media",
            icon: MessageSquare,
            items: [
                { label: "Twitter", val: "@CommunityHubPro", icon: Twitter },
                { label: "LinkedIn", val: "CommunityHub Pro Enterprise", icon: Linkedin },
                { label: "Instagram", val: "@life_at_hub", icon: Instagram }
            ],
            bg: "bg-amber-50",
            color: "text-amber-600"
        }
    ];

    return (
        <div className="min-h-screen bg-[#faf5ff] font-sans">
            <header className="py-24 bg-gradient-to-br from-amber-500 to-purple-700 text-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 mb-10 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition border border-white/20"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </button>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight">Get in Touch</h1>
                    <p className="text-lg sm:text-xl text-amber-50/80 max-w-3xl mx-auto font-medium leading-relaxed">
                        Have questions about our enterprise solutions? Our advisory team is here to assist you 24/7.
                    </p>
                </div>
                <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-400/10 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-24 sm:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-5 space-y-8">
                    {contactGroups.map((group, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-purple-100/50 hover:border-purple-300 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-purple-100/20 group">
                            <div className="flex items-center gap-4 mb-8">
                                <div className={`${group.bg} ${group.color} p-3 rounded-xl group-hover:rotate-12 transition-transform`}>
                                    <group.icon className="h-5 w-5" />
                                </div>
                                <h3 className="text-xl font-black text-gray-900 tracking-tight">{group.title}</h3>
                            </div>
                            <div className="space-y-6">
                                {group.items.map((item, j) => (
                                    <div key={j} className="flex items-start gap-4">
                                        <div className="mt-1">
                                            <item.icon className="h-4 w-4 text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{item.label}</p>
                                            <p className="text-sm font-bold text-gray-700">{item.val}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-7">
                    <div className="bg-white p-10 sm:p-16 rounded-[3rem] border border-purple-100/50 shadow-2xl shadow-purple-100/40 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <div className="relative z-10 space-y-10">
                            <div className="space-y-4">
                                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Inquiry & Feedback</h2>
                                <p className="text-gray-500 font-medium leading-relaxed">
                                    Fill out the form below and our team will get back to you within 15 minutes.
                                </p>
                            </div>
                            <form className="space-y-6" onClick={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">First Name</label>
                                        <input type="text" placeholder="John" className="w-full p-4 bg-[#faf5ff] border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-purple-200 transition outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Last Name</label>
                                        <input type="text" placeholder="Doe" className="w-full p-4 bg-[#faf5ff] border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-purple-200 transition outline-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Email Address</label>
                                    <input type="email" placeholder="john@example.com" className="w-full p-4 bg-[#faf5ff] border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-purple-200 transition outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Message</label>
                                    <textarea placeholder="How can we help?" rows={5} className="w-full p-4 bg-[#faf5ff] border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-purple-200 transition outline-none resize-none"></textarea>
                                </div>
                                <button className="w-full py-5 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-purple-100 flex items-center justify-center gap-4 hover:scale-105 transition active:scale-95 group/btn">
                                    Send Message <Send className="h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>

            {/* Map Placeholder Card */}
            <section className="pb-24 sm:pb-32 px-6">
                <div className="max-w-7xl mx-auto bg-white p-4 rounded-[3rem] border border-purple-100/50 shadow-xl shadow-purple-100/20 overflow-hidden h-[500px] relative group">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.840748184496!2d80.20935517584122!3d13.045791213254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266ef625a5917%3A0xefc41f6f0402b8b!2sDLF%20IT%20Park!5e0!3m2!1sen!2sin!4v1707544000000!5m2!1sen!2sin"
                        className="absolute inset-0 w-full h-full border-none grayscale-[20%] contrast-[1.2] opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                    {/* Overlay for aesthetic */}
                    <div className="absolute bottom-10 left-10 p-6 bg-white rounded-3xl shadow-2xl border border-purple-50 group-hover:-translate-y-2 transition-transform duration-500 max-w-xs">
                        <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-1">Our Location</p>
                        <h4 className="text-lg font-black text-gray-900 tracking-tight mb-2">Chennai HQ, India</h4>
                        <p className="text-xs text-gray-400 font-medium mb-4">DLF Cyber City, Block 4, Ramapuram, Chennai 600089</p>
                        <a
                            href="https://goo.gl/maps/ ChennaiHQ"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[10px] font-black text-purple-600 uppercase tracking-widest hover:text-purple-800 transition-colors"
                        >
                            Get Directions <ArrowRight className="h-3 w-3" />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
