import React, { useState, useEffect, useRef } from 'react';
import {
    User, Shield, Bell, CreditCard,
    Smartphone, Globe, Info, LogOut,
    Camera, Phone, Mail, Building,
    Lock, Key, ShieldCheck, Moon,
    Sun, Languages, HelpCircle, FileText,
    ArrowRight, ChevronRight, Save,
    Settings, Users, Radio, Database,
    UserCircle, Clock, Video, AlertTriangle,
    Map, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

export default function SettingsPage({ userRole = 'Resident' }) {
    const { userData, updateUserData } = useUser();
    const fileInputRef = useRef(null);
    const adminFileInputRef = useRef(null);
    const securityFileInputRef = useRef(null);
    const [activeTab, setActiveTab] = useState('');
    const [saveStatus, setSaveStatus] = useState({ show: false, type: '', message: '' });

    // ── Editable state: Profile (seeded from UserContext / localStorage) ──
    const [profileData, setProfileData] = useState(() => {
        const ctxData = userData?.[userRole];
        if (ctxData) return {
            fullName: ctxData.fullName || 'Parthiban',
            phone: ctxData.phone || '+91 98765 43210',
            email: ctxData.email || 'p.resident@prestige.com',
            profileImage: ctxData.profileImage || null
        };
        const saved = localStorage.getItem('settings_profile');
        return saved ? JSON.parse(saved) : {
            fullName: 'Parthiban',
            phone: '+91 98765 43210',
            email: 'p.resident@prestige.com',
            profileImage: null
        };
    });

    // ── Editable state: Security ──
    const [securityData, setSecurityData] = useState({
        currentPassword: '', newPassword: '', confirmPassword: ''
    });

    // ── Editable state: Emergency ──
    const [emergencyData, setEmergencyData] = useState(() => {
        const saved = localStorage.getItem('settings_emergency');
        return saved ? JSON.parse(saved) : {
            contactName: 'Sarah Johnson',
            contactPhone: '+91 99999 88888'
        };
    });

    // ── Editable state: Admin Profile ──
    const [adminProfileData, setAdminProfileData] = useState(() => {
        const ctxData = userData?.Admin;
        const saved = localStorage.getItem('settings_admin_profile');
        const fromStorage = saved ? JSON.parse(saved) : null;
        return {
            identifier: fromStorage?.identifier || ctxData?.fullName || 'Admin_Hub_HQ',
            email: fromStorage?.email || ctxData?.email || 'admin@prestige.com',
            profileImage: fromStorage?.profileImage || ctxData?.profileImage || null
        };
    });

    // ── Editable state: Security Profile ──
    const [securityProfileData, setSecurityProfileData] = useState(() => {
        const ctxData = userData?.Security;
        const saved = localStorage.getItem('settings_security_profile');
        const fromStorage = saved ? JSON.parse(saved) : null;
        return {
            fullName: fromStorage?.fullName || ctxData?.fullName || 'Security Chief',
            registryUnit: fromStorage?.registryUnit || 'Gate 01 Main Entry',
            profileImage: fromStorage?.profileImage || ctxData?.profileImage || null
        };
    });

    // ── Editable state: Society Config ──
    const [societyData, setSocietyData] = useState(() => {
        const saved = localStorage.getItem('settings_society');
        return saved ? JSON.parse(saved) : {
            name: 'Orchid Towers Prestige',
            totalBlocks: '12',
            address: 'Phase II, Cyber Sector 09, Prestige Way, Metropia.'
        };
    });

    // ── Save handler ──
    const handleSave = (key, data) => {
        try {
            localStorage.setItem(`settings_${key}`, JSON.stringify(data));
            // Sync profile to UserContext so header + dropdown update live
            if (key === 'profile') {
                updateUserData(userRole, {
                    fullName: data.fullName,
                    phone: data.phone,
                    email: data.email,
                    profileImage: data.profileImage || null
                });
            }
            if (key === 'admin_profile') {
                updateUserData('Admin', { fullName: data.identifier, email: data.email, profileImage: data.profileImage || null });
            }
            if (key === 'security_profile') {
                updateUserData('Security', { fullName: data.fullName, profileImage: data.profileImage || null });
            }
            setSaveStatus({ show: true, type: 'success', message: 'Settings saved successfully!' });
            setTimeout(() => setSaveStatus({ show: false, type: '', message: '' }), 3000);
        } catch (err) {
            setSaveStatus({ show: true, type: 'error', message: 'Failed to save. Please try again.' });
            setTimeout(() => setSaveStatus({ show: false, type: '', message: '' }), 3000);
        }
    };

    // ── Photo upload handler ──
    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            const imageData = reader.result;
            const updated = { ...profileData, profileImage: imageData };
            setProfileData(updated);
            // Immediately sync photo to context so header updates at once
            updateUserData(userRole, { profileImage: imageData });
            localStorage.setItem('settings_profile', JSON.stringify(updated));
        };
        reader.readAsDataURL(file);
    };

    // ── Photo remove handler ──
    const handlePhotoRemove = () => {
        const updated = { ...profileData, profileImage: null };
        setProfileData(updated);
        updateUserData(userRole, { profileImage: null });
        localStorage.setItem('settings_profile', JSON.stringify(updated));
    };

    // ── Admin photo upload handler ──
    const handleAdminPhotoUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            const imageData = reader.result;
            const updated = { ...adminProfileData, profileImage: imageData };
            setAdminProfileData(updated);
            updateUserData('Admin', { profileImage: imageData });
            localStorage.setItem('settings_admin_profile', JSON.stringify(updated));
        };
        reader.readAsDataURL(file);
    };

    const handleAdminPhotoRemove = () => {
        const updated = { ...adminProfileData, profileImage: null };
        setAdminProfileData(updated);
        updateUserData('Admin', { profileImage: null });
        localStorage.setItem('settings_admin_profile', JSON.stringify(updated));
    };

    // ── Security photo upload handler ──
    const handleSecurityPhotoUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            const imageData = reader.result;
            const updated = { ...securityProfileData, profileImage: imageData };
            setSecurityProfileData(updated);
            updateUserData('Security', { profileImage: imageData });
            localStorage.setItem('settings_security_profile', JSON.stringify(updated));
        };
        reader.readAsDataURL(file);
    };

    const handleSecurityPhotoRemove = () => {
        const updated = { ...securityProfileData, profileImage: null };
        setSecurityProfileData(updated);
        updateUserData('Security', { profileImage: null });
        localStorage.setItem('settings_security_profile', JSON.stringify(updated));
    };

    const handlePasswordUpdate = () => {
        if (!securityData.currentPassword || !securityData.newPassword || !securityData.confirmPassword) {
            setSaveStatus({ show: true, type: 'error', message: 'Please fill in all password fields.' });
            setTimeout(() => setSaveStatus({ show: false, type: '', message: '' }), 3000);
            return;
        }
        if (securityData.newPassword !== securityData.confirmPassword) {
            setSaveStatus({ show: true, type: 'error', message: 'New passwords do not match.' });
            setTimeout(() => setSaveStatus({ show: false, type: '', message: '' }), 3000);
            return;
        }
        // Simulate password update
        setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setSaveStatus({ show: true, type: 'success', message: 'Password updated successfully!' });
        setTimeout(() => setSaveStatus({ show: false, type: '', message: '' }), 3000);
    };

    // Define role-specific tabs
    const roleTabs = {
        Resident: [
            { id: 'profile', icon: User, label: 'Account & Profile' },
            { id: 'security', icon: Lock, label: 'Security' },
            { id: 'apartment', icon: Building, label: 'Apartment Info' },
            { id: 'notifications', icon: Bell, label: 'Notifications' },
            { id: 'payments', icon: CreditCard, label: 'Payments & Billing' },
            { id: 'app', icon: Smartphone, label: 'App Preferences' },
            { id: 'emergency', icon: Phone, label: 'Emergency Contacts' },
            { id: 'legal', icon: Info, label: 'Legal & Support' },
        ],
        Admin: [
            { id: 'admin_profile', icon: UserCircle, label: 'Admin Profile' },
            { id: 'society', icon: Building, label: 'Society Config' },
            { id: 'users', icon: Users, label: 'User Management' },
            { id: 'broadcast', icon: Radio, label: 'Broadcast Rules' },
            { id: 'system', icon: Settings, label: 'System Preferences' },
            { id: 'backup', icon: Database, label: 'Data Backup & Logs' },
            { id: 'roles', icon: ShieldCheck, label: 'Roles & Permissions' },
        ],
        Security: [
            { id: 'security_profile', icon: Shield, label: 'Security Profile' },
            { id: 'shift', icon: Clock, label: 'Shift & Duty' },
            { id: 'notifications', icon: Bell, label: 'Notification Rules' },
            { id: 'devices', icon: Video, label: 'Device & Camera' },
            { id: 'incident', icon: AlertTriangle, label: 'Incident Reporting' },
        ]
    };

    const tabs = roleTabs[userRole] || roleTabs.Resident;

    useEffect(() => {
        if (tabs.length > 0) setActiveTab(tabs[0].id);
    }, [userRole]);

    return (
        <div className="animate-in fade-in duration-700">
            {/* Save Status Notification */}
            {saveStatus.show && (
                <div className={`fixed top-6 right-6 z-[100] px-6 py-4 rounded-2xl shadow-2xl border flex items-center gap-3 animate-in slide-in-from-right duration-300 ${saveStatus.type === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'
                    }`}>
                    {saveStatus.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
                    <span className="text-[11px] font-black uppercase tracking-widest">{saveStatus.message}</span>
                </div>
            )}

            {/* Header Section */}
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-1 w-8 bg-[var(--primary)] rounded-full"></div>
                    <span className="text-[10px] label-caps opacity-60">Control Center</span>
                </div>
                <h1 className="text-4xl heading-black text-[var(--text-main)] mb-2 capitalize">{userRole} Settings</h1>
                <p className="text-xs font-medium opacity-40 label-caps">Manage your {userRole} experience and preferences</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Sidebar Navigation */}
                <aside className="lg:w-80 shrink-0">
                    <div className="orchid-card rounded-[2.5rem] p-4 sticky top-12">
                        <nav className="space-y-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${activeTab === tab.id
                                        ? 'bg-[var(--primary)] text-white shadow-lg scale-105'
                                        : 'hover:bg-[var(--accent)] text-[var(--text-main)] opacity-60 hover:opacity-100'
                                        }`}
                                >
                                    <tab.icon className={`h-5 w-5 ${activeTab === tab.id ? 'text-white' : 'group-hover:text-[var(--primary)]'}`} />
                                    <span className="text-[10px] label-caps">{tab.label}</span>
                                    {activeTab === tab.id && <ChevronRight className="ml-auto h-4 w-4" />}
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Content Area */}
                <main className="flex-1">
                    <div className="orchid-card rounded-[3rem] p-8 sm:p-12 relative overflow-hidden">
                        {/* Tab Background Decorative Element */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[var(--primary)]/5 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>

                        {/* RESIDENT: Profile Section */}
                        {userRole === 'Resident' && activeTab === 'profile' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Personal Intelligence</h2>
                                    <div className="flex flex-col sm:flex-row items-center gap-10 mb-12">
                                        <div className="relative group">
                                            {/* Hidden file input */}
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handlePhotoUpload}
                                            />
                                            <div className="w-32 h-32 rounded-[2.5rem] profile-gradient overflow-hidden flex items-center justify-center text-white text-4xl heading-black shadow-2xl">
                                                {profileData.profileImage
                                                    ? <img src={profileData.profileImage} alt="profile" className="w-full h-full object-cover" />
                                                    : (profileData.fullName?.charAt(0)?.toUpperCase() || 'P')
                                                }
                                            </div>
                                            <button
                                                onClick={() => fileInputRef.current?.click()}
                                                className="absolute -bottom-2 -right-2 p-3 bg-white rounded-2xl shadow-lg border border-[var(--accent)] text-[var(--primary)] hover:scale-110 transition-transform"
                                                title="Upload photo"
                                            >
                                                <Camera className="h-5 w-5" />
                                            </button>
                                            {profileData.profileImage && (
                                                <button
                                                    onClick={handlePhotoRemove}
                                                    className="absolute -top-2 -right-2 p-2 bg-white rounded-full shadow-lg border border-rose-200 text-rose-500 hover:bg-rose-50 hover:scale-110 transition-all"
                                                    title="Remove photo"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                                                </button>
                                            )}
                                        </div>
                                        <div className="text-center sm:text-left">
                                            <h3 className="text-lg heading-black">{profileData.fullName || 'Parthiban'}</h3>
                                            <p className="text-[10px] label-caps opacity-40 mt-1">Flat A-101 • Orchid Towers</p>
                                            <span className="inline-block mt-4 px-4 py-1.5 bg-rose-50 text-[var(--highlight)] text-[9px] label-caps rounded-full border border-rose-100">
                                                Elite Resident
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 opacity-30" />
                                                <input type="text" value={profileData.fullName} onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })} className="w-full h-14 pl-14 pr-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Phone Number</label>
                                            <div className="relative">
                                                <Phone className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 opacity-30" />
                                                <input type="text" value={profileData.phone} onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })} className="w-full h-14 pl-14 pr-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Email Address</label>
                                            <div className="relative">
                                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 opacity-30" />
                                                <input type="email" value={profileData.email} onChange={(e) => setProfileData({ ...profileData, email: e.target.value })} className="w-full h-14 pl-14 pr-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-[var(--accent)]">
                                    <button onClick={() => handleSave('profile', profileData)} className="flex items-center gap-3 px-10 py-5 bg-[var(--primary)] text-white rounded-2xl heading-black text-[11px] uppercase tracking-widest hover:shadow-xl hover:shadow-purple-200 transition-all active:scale-95">
                                        <Save className="h-4 w-4" /> Save Profile Intel
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* SHARED: Security (Password Change) */}
                        {(userRole === 'Resident' || userRole === 'Security') && activeTab === 'security' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Access Control</h2>
                                    <div className="p-8 bg-rose-50 rounded-[2rem] border border-rose-100 flex items-center justify-between mb-12">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center text-[var(--highlight)] shadow-sm">
                                                <ShieldCheck className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] label-caps text-[var(--highlight)]">Security Status</p>
                                                <h4 className="text-sm heading-black">Secure Active</h4>
                                            </div>
                                        </div>
                                        <div className="h-3 w-3 rounded-full bg-[var(--highlight)] animate-pulse"></div>
                                    </div>

                                    <form className="space-y-8 max-w-xl">
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Current Password</label>
                                            <div className="relative">
                                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 opacity-30" />
                                                <input type="password" placeholder="••••••••" value={securityData.currentPassword} onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })} className="w-full h-14 pl-14 pr-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-[10px] label-caps opacity-40 ml-4">New Password</label>
                                                <div className="relative">
                                                    <Key className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 opacity-30" />
                                                    <input type="password" placeholder="••••••••" value={securityData.newPassword} onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })} className="w-full h-14 pl-14 pr-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] label-caps opacity-40 ml-4">Confirm New</label>
                                                <div className="relative">
                                                    <Key className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 opacity-30" />
                                                    <input type="password" placeholder="••••••••" value={securityData.confirmPassword} onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })} className="w-full h-14 pl-14 pr-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                                </div>
                                            </div>
                                        </div>
                                        <button type="button" onClick={handlePasswordUpdate} className="px-10 py-5 bg-[var(--text-main)] text-white rounded-2xl heading-black text-[11px] uppercase tracking-widest hover:bg-rose-950 transition-all">
                                            Update Access Key
                                        </button>
                                    </form>
                                </div>

                                <div className="pt-8 border-t border-[var(--accent)]">
                                    <div className="flex items-center justify-between mb-8">
                                        <div>
                                            <h3 className="text-sm heading-black">Multi-Factor Authentication</h3>
                                            <p className="text-[10px] font-medium opacity-40 mt-1 uppercase tracking-tighter">Add an extra layer of security to your vault</p>
                                        </div>
                                        <button className="w-16 h-8 rounded-full relative transition-all bg-[var(--primary)]">
                                            <div className="absolute top-1 left-9 w-6 h-6 rounded-full bg-white shadow-md"></div>
                                        </button>
                                    </div>

                                    <div className="p-8 bg-white border border-[var(--accent)] rounded-3xl group cursor-pointer hover:border-[var(--highlight)] transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-6">
                                                <div className="h-12 w-12 bg-rose-50 text-[var(--highlight)] rounded-2xl flex items-center justify-center">
                                                    <LogOut className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm heading-black">Global Session Termination</h4>
                                                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">Logout from all other active devices</p>
                                                </div>
                                            </div>
                                            <ArrowRight className="h-5 w-5 opacity-20" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* RESIDENT: Apartment Info */}
                        {userRole === 'Resident' && activeTab === 'apartment' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Apartment Logistics</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                                        <div>
                                            <p className="text-[10px] label-caps opacity-40 mb-2">Block Name</p>
                                            <p className="text-lg heading-black">Orchid Towers</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] label-caps opacity-40 mb-2">Flat Number</p>
                                            <p className="text-lg heading-black">A-101 (First Floor)</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] label-caps opacity-40 mb-2">Occupancy Type</p>
                                            <p className="text-lg heading-black">Owner</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] label-caps opacity-40 mb-2">Registry Date</p>
                                            <p className="text-lg heading-black">12 June 2022</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-10 bg-[var(--layout-bg)] rounded-[3rem] border border-[var(--accent)] space-y-6">
                                    <div className="flex items-center gap-4">
                                        <Info className="h-5 w-5 text-[var(--primary)]" />
                                        <h4 className="text-sm heading-black">Read-Only Protocol</h4>
                                    </div>
                                    <p className="text-xs font-medium text-[var(--text-main)] opacity-60 leading-relaxed">
                                        Apartment details are synchronized with the Society Master Registry. If you've recently renovated or changed occupancy status, please submit property documents to the Admin HQ for updates.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* RESIDENT: Emergency Contacts */}
                        {userRole === 'Resident' && activeTab === 'emergency' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Emergency Protocols</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Primary Contact Name</label>
                                            <input type="text" value={emergencyData.contactName} onChange={(e) => setEmergencyData({ ...emergencyData, contactName: e.target.value })} className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Emergency Phone</label>
                                            <input type="text" value={emergencyData.contactPhone} onChange={(e) => setEmergencyData({ ...emergencyData, contactPhone: e.target.value })} className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-[var(--accent)]">
                                    <button onClick={() => handleSave('emergency', emergencyData)} className="flex items-center gap-3 px-10 py-5 bg-[var(--highlight)] text-white rounded-2xl heading-black text-[11px] uppercase tracking-widest hover:shadow-xl hover:shadow-rose-200 transition-all active:scale-95">
                                        <Save className="h-4 w-4" /> Synchronize Emergency Data
                                    </button>
                                </div>
                            </div>
                        )}
                        {/* RESIDENT: Payments & Billing */}
                        {userRole === 'Resident' && activeTab === 'payments' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Financial Intelligence</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                                        <div className="p-8 bg-indigo-50 border border-indigo-100 rounded-[2.5rem]">
                                            <p className="text-[10px] label-caps text-indigo-600 mb-2">Primary Payment Method</p>
                                            <div className="flex items-center gap-4">
                                                <CreditCard className="h-6 w-6 text-indigo-600" />
                                                <h3 className="text-lg heading-black">•••• 4242</h3>
                                            </div>
                                            <p className="text-xs font-medium text-indigo-700/60 mt-2">Expires: 12/26</p>
                                        </div>
                                        <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem]">
                                            <p className="text-[10px] label-caps opacity-40 mb-2">Auto-Pay Status</p>
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-lg heading-black">Active</h3>
                                                <button className="w-12 h-6 rounded-full bg-indigo-600 relative">
                                                    <div className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-sm heading-black ml-4">Billing History Protocol</h3>
                                        <div className="space-y-3">
                                            {[
                                                { id: 'INV-001', date: '01 Feb 2024', amount: '₹12,500', status: 'Paid' },
                                                { id: 'INV-002', date: '01 Jan 2024', amount: '₹12,500', status: 'Paid' }
                                            ].map((inv) => (
                                                <div key={inv.id} className="p-6 bg-white border border-[var(--accent)] rounded-3xl flex items-center justify-between group hover:border-indigo-200 transition-all">
                                                    <div className="flex items-center gap-6">
                                                        <div className="h-10 w-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                                                            <FileText className="h-5 w-5" />
                                                        </div>
                                                        <div>
                                                            <h4 className="text-[11px] heading-black">{inv.id}</h4>
                                                            <p className="text-[9px] font-bold opacity-40 uppercase tracking-tighter">{inv.date}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-8">
                                                        <span className="text-[11px] heading-black">{inv.amount}</span>
                                                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[8px] font-black rounded-full uppercase tracking-widest">{inv.status}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SHARED: App Preferences */}
                        {activeTab === 'app' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Interface Preferences</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem] group cursor-pointer hover:border-indigo-200 transition-all">
                                            <div className="flex items-center justify-between mb-6">
                                                <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <Moon className="h-6 w-6" />
                                                </div>
                                                <div className="w-12 h-6 rounded-full bg-slate-100 relative">
                                                    <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
                                                </div>
                                            </div>
                                            <h4 className="text-sm heading-black">Midnight Protocol</h4>
                                            <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">Dark mode for night ops</p>
                                        </div>
                                        <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem] group cursor-pointer hover:border-indigo-200 transition-all">
                                            <div className="flex items-center gap-6 mb-6">
                                                <div className="h-12 w-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <Languages className="h-6 w-6" />
                                                </div>
                                            </div>
                                            <h4 className="text-sm heading-black">Intelligence Language</h4>
                                            <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">English (HQ Standard)</p>
                                        </div>
                                    </div>

                                    {userRole === 'Resident' && (
                                        <div className="pt-8 space-y-4">
                                            <h3 className="text-[10px] label-caps opacity-40 ml-4">Resident Discovery</h3>
                                            <div className="flex items-center justify-between p-6 bg-white border border-[var(--accent)] rounded-[2rem]">
                                                <div className="flex items-center gap-6">
                                                    <div className="h-12 w-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
                                                        <Globe className="h-6 w-6" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm heading-black">Public Registry Visibility</h4>
                                                        <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">Allow neighbors to find your profile</p>
                                                    </div>
                                                </div>
                                                <button className="w-16 h-8 rounded-full relative transition-all bg-rose-600 shadow-lg shadow-rose-100">
                                                    <div className="absolute top-1 left-9 w-6 h-6 rounded-full bg-white shadow-md transition-all"></div>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ADMIN: Admin Profile Section */}
                        {userRole === 'Admin' && activeTab === 'admin_profile' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Command Credentials</h2>
                                    <div className="flex flex-col sm:flex-row items-center gap-10 mb-12">
                                        <div className="relative group">
                                            {/* Hidden file input */}
                                            <input
                                                ref={adminFileInputRef}
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handleAdminPhotoUpload}
                                            />
                                            <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-600 overflow-hidden flex items-center justify-center text-white text-4xl heading-black shadow-2xl">
                                                {adminProfileData.profileImage
                                                    ? <img src={adminProfileData.profileImage} alt="admin profile" className="w-full h-full object-cover" />
                                                    : (adminProfileData.identifier?.charAt(0)?.toUpperCase() || 'A')
                                                }
                                            </div>
                                            <button
                                                onClick={() => adminFileInputRef.current?.click()}
                                                className="absolute -bottom-2 -right-2 p-3 bg-white rounded-2xl shadow-lg border border-[var(--accent)] text-indigo-600 hover:scale-110 transition-transform"
                                                title="Upload photo"
                                            >
                                                <Camera className="h-5 w-5" />
                                            </button>
                                            {adminProfileData.profileImage && (
                                                <button
                                                    onClick={handleAdminPhotoRemove}
                                                    className="absolute -top-2 -right-2 p-2 bg-white rounded-full shadow-lg border border-rose-200 text-rose-500 hover:bg-rose-50 hover:scale-110 transition-all"
                                                    title="Remove photo"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                                                </button>
                                            )}
                                        </div>
                                        <div className="text-center sm:text-left">
                                            <h3 className="text-lg heading-black">{adminProfileData.identifier || 'Admin Hub'}</h3>
                                            <p className="text-[10px] label-caps opacity-40 mt-1">Superuser Access • Society Management</p>
                                            <span className="inline-block mt-4 px-4 py-1.5 bg-indigo-50 text-indigo-600 text-[9px] label-caps rounded-full border border-indigo-100">
                                                Level 5 Authorization
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Admin Identifier</label>
                                            <input type="text" value={adminProfileData.identifier} onChange={(e) => setAdminProfileData({ ...adminProfileData, identifier: e.target.value })} className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Contact Email</label>
                                            <input type="email" value={adminProfileData.email} onChange={(e) => setAdminProfileData({ ...adminProfileData, email: e.target.value })} className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-[var(--accent)]">
                                    <button onClick={() => handleSave('admin_profile', adminProfileData)} className="flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-2xl heading-black text-[11px] uppercase tracking-widest hover:shadow-xl transition-all active:scale-95">
                                        <Key className="h-4 w-4" /> Update Admin Passkey
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ADMIN: Society Configuration */}
                        {userRole === 'Admin' && activeTab === 'society' && (
                            <div className="space-y-12 relative z-10">
                                <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Society Intelligence Config</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] label-caps opacity-40 ml-4">Society Name</label>
                                        <input type="text" value={societyData.name} onChange={(e) => setSocietyData({ ...societyData, name: e.target.value })} className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] label-caps opacity-40 ml-4">Total Blocks</label>
                                        <input type="number" value={societyData.totalBlocks} onChange={(e) => setSocietyData({ ...societyData, totalBlocks: e.target.value })} className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps outline-none" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-[10px] label-caps opacity-40 ml-4">Registry Address</label>
                                        <textarea rows="3" value={societyData.address} onChange={(e) => setSocietyData({ ...societyData, address: e.target.value })} className="w-full p-6 bg-white border border-[var(--accent)] rounded-[2rem] text-[11px] label-caps outline-none resize-none" />
                                    </div>
                                </div>
                                <button onClick={() => handleSave('society', societyData)} className="px-10 py-5 bg-[var(--primary)] text-white rounded-2xl heading-black text-[11px] uppercase tracking-widest transition-all hover:shadow-xl hover:shadow-purple-200 active:scale-95">
                                    Push Society Global Sync
                                </button>
                            </div>
                        )}

                        {/* ADMIN: User Management */}
                        {userRole === 'Admin' && activeTab === 'users' && (
                            <div className="space-y-12 relative z-10">
                                <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Registry Control (Users)</h2>
                                <div className="space-y-4">
                                    {[
                                        { role: 'Resident', count: 480, status: 'Active' },
                                        { role: 'Security Personnel', count: 24, status: 'Active' },
                                        { role: 'Maintenance Staff', count: 45, status: 'Active' },
                                        { role: 'Vendor/External', count: 12, status: 'Restricted' }
                                    ].map((group, i) => (
                                        <div key={i} className="flex items-center justify-between p-8 bg-white border border-[var(--accent)] rounded-[2rem] group hover:border-indigo-400 transition-all">
                                            <div className="flex items-center gap-6">
                                                <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                                    <Users className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm heading-black">{group.role} Central</h4>
                                                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">{group.count} Registered Identities</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className={`px-3 py-1 text-[8px] font-black rounded-full uppercase tracking-widest ${group.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                                    {group.status}
                                                </span>
                                                <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-indigo-600 transition-colors">
                                                    <ChevronRight className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ADMIN: Broadcast Rules */}
                        {userRole === 'Admin' && activeTab === 'broadcast' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Broadcast Protocols</h2>
                                    <div className="space-y-6">
                                        {[
                                            { id: 'emergency', label: 'Emergency Override', desc: 'Allow high-priority emergency broadcasts to bypass all user silences' },
                                            { id: 'billing', label: 'Automated Billing Alerts', desc: 'Trigger automated push notifications for maintenance dues' },
                                            { id: 'visitor', label: 'Visitor Analytics for HQ', desc: 'Send daily visitor trend reports to administration' }
                                        ].map((item) => (
                                            <div key={item.id} className="flex items-center justify-between p-6 bg-white border border-[var(--accent)] rounded-[2rem] group">
                                                <div className="max-w-md">
                                                    <h4 className="text-sm heading-black">{item.label}</h4>
                                                    <p className="text-[10px] font-medium opacity-40 mt-1 uppercase tracking-tighter leading-snug">{item.desc}</p>
                                                </div>
                                                <button className="w-16 h-8 rounded-full relative transition-all bg-indigo-600 shadow-lg shadow-indigo-100">
                                                    <div className="absolute top-1 left-9 w-6 h-6 rounded-full bg-white shadow-md transition-all"></div>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="pt-8 border-t border-[var(--accent)]">
                                    <button className="flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-2xl heading-black text-[11px] uppercase tracking-widest hover:shadow-xl transition-all">
                                        <Radio className="h-4 w-4" /> Update Broadcast Master
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ADMIN: System Preferences */}
                        {userRole === 'Admin' && activeTab === 'system' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">System Core Preferences</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Default Intelligence Dashboard</label>
                                            <select className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps outline-none appearance-none cursor-pointer">
                                                <option>Facility Usage (Default)</option>
                                                <option>Financial Oversight</option>
                                                <option>Security Command</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">UI Density Protocol</label>
                                            <select className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps outline-none appearance-none cursor-pointer">
                                                <option>Standard (Optimized)</option>
                                                <option>Compact (Data Heavy)</option>
                                                <option>Spacious (Visual)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ADMIN: Data Backup & Logs */}
                        {userRole === 'Admin' && activeTab === 'backup' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Data Persistence & Vault</h2>
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
                                        <div className="p-8 bg-indigo-50/50 border border-indigo-100 rounded-[2.5rem]">
                                            <p className="text-[10px] label-caps text-indigo-600 mb-2">Last Vault Sync</p>
                                            <h3 className="text-lg heading-black">12 Feb 2026</h3>
                                            <p className="text-xs font-medium text-indigo-700/60 mt-2">Status: Verified Integrity</p>
                                        </div>
                                        <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem]">
                                            <p className="text-[10px] label-caps opacity-40 mb-2">Backup Frequency</p>
                                            <h3 className="text-lg heading-black">Daily (02:00 IST)</h3>
                                            <p className="text-xs font-medium opacity-40 mt-2">Cloud Storage: Active</p>
                                        </div>
                                        <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem]">
                                            <p className="text-[10px] label-caps opacity-40 mb-2">Log Retention Policy</p>
                                            <h3 className="text-lg heading-black">365 Days Alpha</h3>
                                            <p className="text-xs font-medium opacity-40 mt-2">Compliance Level: High</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <button className="flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-2xl heading-black text-[11px] uppercase tracking-widest hover:shadow-xl transition-all">
                                            <Database className="h-4 w-4" /> Trigger Manual Sync
                                        </button>
                                        <button className="flex items-center gap-3 px-10 py-5 bg-white border border-indigo-200 text-indigo-600 rounded-2xl heading-black text-[11px] uppercase tracking-widest hover:bg-indigo-50 transition-all">
                                            <FileText className="h-4 w-4" /> Export Operations Log
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ADMIN: Roles & Permissions */}
                        {userRole === 'Admin' && activeTab === 'roles' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Access Hierarchy Control</h2>
                                    <div className="space-y-4">
                                        {[
                                            { role: 'Resident', access: 'Tier 1 - Standard Portal', color: 'indigo' },
                                            { role: 'Security Personnel', access: 'Tier 3 - Gate & Marshal Command', color: 'emerald' },
                                            { role: 'Maintenance Staff', access: 'Tier 2 - Service Inventory', color: 'amber' },
                                            { role: 'Super Admin', access: 'Tier 5 - Root Architecture', color: 'rose' }
                                        ].map((tier, i) => (
                                            <div key={i} className="p-8 bg-white border border-[var(--accent)] rounded-[2rem] flex items-center justify-between group">
                                                <div className="flex items-center gap-6">
                                                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center bg-indigo-50 text-indigo-600`}>
                                                        <ShieldCheck className="h-6 w-6" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm heading-black">{tier.role}</h4>
                                                        <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">{tier.access}</p>
                                                    </div>
                                                </div>
                                                <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-indigo-600 transition-colors">
                                                    <Settings className="h-5 w-5" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SECURITY: Security Profile Section */}
                        {userRole === 'Security' && activeTab === 'security_profile' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Marshal Credentials</h2>
                                    <div className="flex flex-col sm:flex-row items-center gap-10 mb-12">
                                        <div className="relative group">
                                            {/* Hidden file input */}
                                            <input
                                                ref={securityFileInputRef}
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handleSecurityPhotoUpload}
                                            />
                                            <div className="w-32 h-32 rounded-[2.5rem] bg-emerald-600 overflow-hidden flex items-center justify-center text-white text-4xl heading-black shadow-2xl">
                                                {securityProfileData.profileImage
                                                    ? <img src={securityProfileData.profileImage} alt="security profile" className="w-full h-full object-cover" />
                                                    : (securityProfileData.fullName?.charAt(0)?.toUpperCase() || 'S')
                                                }
                                            </div>
                                            <button
                                                onClick={() => securityFileInputRef.current?.click()}
                                                className="absolute -bottom-2 -right-2 p-3 bg-white rounded-2xl shadow-lg border border-[var(--accent)] text-emerald-600 hover:scale-110 transition-transform"
                                                title="Upload photo"
                                            >
                                                <Camera className="h-5 w-5" />
                                            </button>
                                            {securityProfileData.profileImage && (
                                                <button
                                                    onClick={handleSecurityPhotoRemove}
                                                    className="absolute -top-2 -right-2 p-2 bg-white rounded-full shadow-lg border border-rose-200 text-rose-500 hover:bg-rose-50 hover:scale-110 transition-all"
                                                    title="Remove photo"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                                                </button>
                                            )}
                                        </div>
                                        <div className="text-center sm:text-left">
                                            <h3 className="text-lg heading-black">{securityProfileData.fullName || 'Security Chief'}</h3>
                                            <p className="text-[10px] label-caps opacity-40 mt-1">Personnel ID: GT-SH-091 • Gate Control</p>
                                            <span className="inline-block mt-4 px-4 py-1.5 bg-emerald-50 text-emerald-600 text-[9px] label-caps rounded-full border border-emerald-100">
                                                On-Duty Status
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Full Name</label>
                                            <input type="text" value={securityProfileData.fullName} onChange={(e) => setSecurityProfileData({ ...securityProfileData, fullName: e.target.value })} className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] label-caps opacity-40 ml-4">Registry Unit</label>
                                            <input type="text" value={securityProfileData.registryUnit} onChange={(e) => setSecurityProfileData({ ...securityProfileData, registryUnit: e.target.value })} className="w-full h-14 px-6 bg-white border border-[var(--accent)] rounded-2xl text-[11px] label-caps focus:ring-2 focus:ring-[var(--secondary)] outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-[var(--accent)]">
                                    <button onClick={() => handleSave('security_profile', securityProfileData)} className="flex items-center gap-3 px-10 py-5 bg-emerald-600 text-white rounded-2xl heading-black text-[11px] uppercase tracking-widest hover:shadow-xl transition-all active:scale-95">
                                        <Key className="h-4 w-4" /> Reset Portal Passkey
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* SECURITY: Shift & Duty Preferences */}
                        {userRole === 'Security' && activeTab === 'shift' && (
                            <div className="space-y-12 relative z-10">
                                <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Duty Logistics</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="p-8 bg-emerald-50 rounded-[2.5rem] border border-emerald-100">
                                        <p className="text-[10px] label-caps text-emerald-600 mb-2">Current Active Shift</p>
                                        <h3 className="text-lg heading-black">Alpha Shift (0800 - 1600)</h3>
                                        <p className="text-xs font-medium text-emerald-700/60 mt-2">Next Rotation: 14 Feb 2026</p>
                                    </div>
                                    <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem]">
                                        <p className="text-[10px] label-caps opacity-40 mb-2">Assigned Sector</p>
                                        <h3 className="text-lg heading-black">Main Gate Complex</h3>
                                        <p className="text-xs font-medium opacity-40 mt-2">Zone: High Frequency</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-[10px] label-caps opacity-40 ml-4">Reporting Preferences</h4>
                                    <div className="flex items-center gap-6 p-6 hover:bg-emerald-50/50 rounded-3xl transition-colors border border-transparent hover:border-emerald-100">
                                        <Clock className="h-6 w-6 text-emerald-600" />
                                        <span className="text-[11px] label-caps">Auto-Clock-In when entering Geofence</span>
                                        <button className="ml-auto w-12 h-6 rounded-full bg-emerald-600 relative">
                                            <div className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SECURITY: Device & Camera Access */}
                        {userRole === 'Security' && activeTab === 'devices' && (
                            <div className="space-y-12 relative z-10">
                                <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Device Authorization</h2>
                                <div className="space-y-6">
                                    {[
                                        { id: 'CAM-01', label: 'Main Entry HD PTZ', status: 'Online', battery: '100% (AC)' },
                                        { id: 'GT-PAD-09', label: 'Marshal Handheld Unit', status: 'Syncing', battery: '84%' },
                                        { id: 'LPR-SYS', label: 'License Plate Intel System', status: 'Online', battery: 'N/A' }
                                    ].map((dev) => (
                                        <div key={dev.id} className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem] flex items-center justify-between group">
                                            <div className="flex items-center gap-6">
                                                <div className="h-12 w-12 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-all">
                                                    <Video className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm heading-black">{dev.label}</h4>
                                                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">ID: {dev.id} • {dev.battery}</p>
                                                </div>
                                            </div>
                                            <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 text-[9px] font-black rounded-full uppercase tracking-widest border border-emerald-100">
                                                {dev.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* SECURITY: Incident Reporting Config */}
                        {userRole === 'Security' && activeTab === 'incident' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Incident Intel Protocols</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                        <div className="p-8 bg-rose-50 border border-rose-100 rounded-[2.5rem]">
                                            <p className="text-[10px] label-caps text-rose-600 mb-2">Primary Incident Trigger</p>
                                            <h3 className="text-lg heading-black">Silent Alarm - SOS</h3>
                                            <p className="text-xs font-medium text-rose-700/60 mt-2">Target: Admin HQ + Local Police</p>
                                        </div>
                                        <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem]">
                                            <p className="text-[10px] label-caps opacity-40 mb-2">Report Template</p>
                                            <h3 className="text-lg heading-black">Standard Marshal Log</h3>
                                            <p className="text-xs font-medium opacity-40 mt-2">Fields: 12 Active Intel Points</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-[10px] label-caps opacity-40 ml-4">Reporting Automation</h4>
                                        <div className="flex items-center justify-between p-6 hover:bg-rose-50/50 rounded-3xl transition-all border border-transparent hover:border-rose-100 group">
                                            <div className="flex items-center gap-6">
                                                <div className="h-12 w-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
                                                    <FileText className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm heading-black">Auto-Generate Nightly Summary</h4>
                                                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">Compile all logs at 04:00 IST</p>
                                                </div>
                                            </div>
                                            <button className="w-16 h-8 rounded-full relative transition-all bg-rose-600 shadow-lg shadow-rose-100">
                                                <div className="absolute top-1 left-9 w-6 h-6 rounded-full bg-white shadow-md transition-all"></div>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}


                        {/* GNERAL: App Preferences (Global) */}
                        {activeTab === 'app' && userRole !== 'Resident' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Portal Preferences</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem] flex items-center justify-between">
                                            <div className="flex items-center gap-6">
                                                <div className="h-12 w-12 bg-amber-50 text-[var(--vibrant-amber)] rounded-2xl flex items-center justify-center">
                                                    <Sun className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm heading-black">Visual Mode</h4>
                                                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">Day Ops</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-8 bg-white border border-[var(--accent)] rounded-[2.5rem] flex items-center justify-between">
                                            <div className="flex items-center gap-6">
                                                <div className="h-12 w-12 bg-emerald-50 text-[var(--vibrant-emerald)] rounded-2xl flex items-center justify-center">
                                                    <Languages className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm heading-black">System Language</h4>
                                                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter mt-1">English (Global)</p>
                                                </div>
                                            </div>
                                            <ChevronRight className="h-5 w-5 opacity-20" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* GNERAL: Notifications (Unified Logic but role targeted) */}
                        {activeTab === 'notifications' && (
                            <div className="space-y-12 relative z-10">
                                <div>
                                    <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">{userRole} Alert Rules</h2>
                                    <div className="space-y-6">
                                        {(userRole === 'Resident' ? [
                                            { id: 'maintenance', label: 'Maintenance Alerts', desc: 'Monthly bill reminders and receipts' },
                                            { id: 'visitor', label: 'Visitor Access Protocols', desc: 'Real-time entry notifications' },
                                            { id: 'announcements', label: 'Society Broadcasts', desc: 'Official news and emergency alerts' }
                                        ] : userRole === 'Admin' ? [
                                            { id: 'complaints', label: 'Critical Issue Alerts', desc: 'Push notifications for P1 complaints' },
                                            { id: 'system', label: 'System Health Intel', desc: 'Alerts when system resources are high' },
                                            { id: 'audit', label: 'Audit Log Notifications', desc: 'Notify on restricted access attempts' }
                                        ] : [
                                            { id: 'entry', label: 'Gate Entry Triggers', desc: 'Notify on every unauthorized attempt' },
                                            { id: 'panic', label: 'Panic Button Response', desc: 'Loud override for emergency signals' },
                                            { id: 'shift', label: 'Shift Transition Intel', desc: 'Duty handover reminders' }
                                        ]).map((item) => (
                                            <div key={item.id} className="flex items-center justify-between p-6 hover:bg-[var(--accent)]/30 rounded-3xl transition-colors group">
                                                <div className="max-w-md">
                                                    <h4 className="text-sm heading-black">{item.label}</h4>
                                                    <p className="text-[10px] font-medium opacity-40 mt-1 uppercase tracking-tighter leading-snug">{item.desc}</p>
                                                </div>
                                                <button className="w-16 h-8 rounded-full relative transition-all bg-[var(--primary)] shadow-lg shadow-purple-200">
                                                    <div className="absolute top-1 left-9 w-6 h-6 rounded-full bg-white shadow-md transition-all"></div>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SHARED: Legal & Support (Available to all) */}
                        {activeTab === 'legal' && (
                            <div className="space-y-10 relative z-10">
                                <h2 className="text-xl heading-black mb-8 border-b border-[var(--accent)] pb-4">Compliance & Protocol</h2>
                                <div className="space-y-4">
                                    {[
                                        { icon: FileText, label: `${userRole} Service Agreement`, color: 'bg-indigo-50 text-indigo-600' },
                                        { icon: Lock, label: 'Enterprise Data Privacy', color: 'bg-rose-50 text-[var(--highlight)]' },
                                        { icon: HelpCircle, label: 'HQ Intelligence Support', color: 'bg-amber-50 text-amber-600' }
                                    ].map((link, i) => (
                                        <button key={i} className="w-full flex items-center justify-between p-6 bg-white border border-[var(--accent)] rounded-[2rem] hover:border-indigo-200 transition-all group">
                                            <div className="flex items-center gap-6">
                                                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${link.color}`}>
                                                    <link.icon className="h-6 w-6" />
                                                </div>
                                                <span className="text-sm heading-black">{link.label}</span>
                                            </div>
                                            <ChevronRight className="h-5 w-5 opacity-20 group-hover:opacity-100 transition-all" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* EMPTY STATE FOR TABS NOT IMPLEMENTED IN A SECTION */}
                        {!activeTab && (
                            <div className="py-20 text-center opacity-20">
                                <Settings className="h-16 w-16 mx-auto mb-6" />
                                <h3 className="heading-black">Initializing Intel...</h3>
                            </div>
                        )}

                    </div>
                </main>
            </div>
        </div>
    );
}
