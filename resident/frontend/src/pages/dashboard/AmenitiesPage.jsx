import React, { useState } from 'react';
import {
    Clock, Users, MapPin, Calendar,
    ChevronDown, Plus, CheckCircle2,
    AlertCircle, MessageSquare, Wrench,
    Smartphone, Camera, Image, X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useComplaints } from '../../context/ComplaintContext';
import { useAmenities } from '../../context/AmenityContext';

export default function AmenitiesPage() {
    const { addComplaint, complaints } = useComplaints();
    const { facilities, bookings, addBooking } = useAmenities();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Amenities');

    const [issueData, setIssueData] = useState({ category: 'Plumbing', title: '', description: '' });
    const [issueSubmitted, setIssueSubmitted] = useState(false);
    const [selectedFacility, setSelectedFacility] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedSlot, setSelectedSlot] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    const [imageError, setImageError] = useState('');
    const fileInputRef = React.useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        addBooking({
            resident: "Parthiban",
            facility: selectedFacility,
            date: selectedDate,
            slot: selectedSlot
        });

        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);

        // Reset form
        setSelectedFacility('');
        setSelectedSlot('');
        setSelectedDate('');
    };

    const amenities = facilities;

    const slots = [
        '06:00 AM - 08:00 AM',
        '08:00 AM - 10:00 AM',
        '10:00 AM - 12:00 PM',
        '12:00 PM - 02:00 PM',
        '02:00 PM - 04:00 PM',
        '04:00 PM - 06:00 PM',
        '06:00 PM - 08:00 PM',
        '08:00 PM - 10:00 PM'
    ];


    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500 pb-12">
            {/* Main Tabs */}
            <div className="flex gap-4">
                <button
                    onClick={() => setActiveTab('Amenities')}
                    className={`flex-1 py-3 text-sm font-medium rounded-lg border transition-all ${activeTab === 'Amenities'
                        ? 'border-purple-600 text-purple-600 bg-white shadow-sm'
                        : 'border-gray-200 text-gray-400 bg-gray-50/50 hover:bg-white'
                        }`}
                >
                    Amenity Booking
                </button>
                <button
                    onClick={() => setActiveTab('Helpdesk')}
                    className={`flex-1 py-3 text-sm font-medium rounded-lg border transition-all ${activeTab === 'Helpdesk'
                        ? 'border-purple-600 text-purple-600 bg-white shadow-sm'
                        : 'border-gray-200 text-gray-400 bg-gray-50/50 hover:bg-white'
                        }`}
                >
                    Helpdesk
                </button>
            </div>

            {activeTab === 'Amenities' ? (
                <>
                    {/* Amenity Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {amenities.map((item, i) => (
                            <div key={i} className="h-48 rounded-xl overflow-hidden relative shadow-sm hover:shadow-md transition-shadow">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40"></div>
                                <div className="absolute bottom-4 left-4 text-white">
                                    <h3 className="text-sm font-bold">{item.name}</h3>
                                    <p className="text-[10px] font-medium opacity-90">{item.time}</p>
                                    <p className="text-[10px] font-medium opacity-90">Capacity: {item.capacity}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Success Notification */}
                    {showSuccess && (
                        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                            <div className="flex-1">
                                <p className="text-[11px] font-black text-emerald-900 uppercase tracking-widest">Booking Transmitted</p>
                                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Details sent to Admin Dashboard for approval</p>
                            </div>
                        </div>
                    )}

                    {/* Booking Form Card */}
                    <div className="bg-white rounded-xl p-8 shadow-lg shadow-gray-200/50 space-y-6">
                        <h2 className="text-sm font-semibold text-gray-700">Book Amenity</h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">Select Facility</label>
                                <div className="relative">
                                    <select
                                        className="w-full h-11 px-4 bg-white border border-gray-200 rounded-lg text-xs font-medium appearance-none outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600/10 cursor-pointer"
                                        value={selectedFacility}
                                        onChange={(e) => setSelectedFacility(e.target.value)}
                                        required
                                    >
                                        <option value="">Choose a facility</option>
                                        {amenities.map(a => <option key={a.name}>{a.name}</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">Select Date</label>
                                <input
                                    type="date"
                                    className="w-full h-11 px-4 bg-white border border-gray-200 rounded-lg text-xs font-medium outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600/10"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">Select Time Slot</label>
                                <div className="relative">
                                    <select
                                        className="w-full h-11 px-4 bg-white border border-gray-200 rounded-lg text-xs font-medium appearance-none outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600/10 cursor-pointer"
                                        value={selectedSlot}
                                        onChange={(e) => setSelectedSlot(e.target.value)}
                                        required
                                    >
                                        <option value="">Choose a time slot</option>
                                        {slots.map(s => <option key={s}>{s}</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full h-12 bg-purple-600 text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-purple-700 transition flex items-center justify-center gap-2 mt-4"
                            >
                                <Plus className="h-4 w-4" /> Book Slot
                            </button>
                        </form>
                    </div>

                    {/* My Bookings List Card */}
                    <div className="bg-white rounded-xl p-8 shadow-lg shadow-gray-200/50">
                        <h2 className="text-base font-bold text-gray-900 mb-8">My Bookings</h2>
                        <div className="space-y-6">
                            {bookings.filter(b => b.resident === "Parthiban").length === 0 ? (
                                <div className="py-12 text-center text-gray-400">
                                    <Calendar className="h-8 w-8 mx-auto mb-2 opacity-20" />
                                    <p className="text-[10px] font-bold uppercase tracking-widest">No bookings yet</p>
                                </div>
                            ) : (
                                bookings.filter(b => b.resident === "Parthiban").map((b, i) => (
                                    <div key={i} className="pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-2.5">
                                                <div className="p-1.5 bg-gray-50 rounded-md">
                                                    <MapPin className="h-3.5 w-3.5 text-purple-600" />
                                                </div>
                                                <span className="text-sm font-bold text-gray-800">{b.facility}</span>
                                            </div>
                                            <span className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-wider ${b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' :
                                                b.status === 'rejected' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                                                }`}>
                                                {b.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                                            <div className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {b.date}</div>
                                            <div className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {b.slot}</div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <div className="space-y-6 max-w-5xl mx-auto">
                    {/* Report an Issue Card */}
                    <div className="bg-white rounded-xl p-8 shadow-lg shadow-gray-200/50 space-y-6">
                        <h2 className="text-sm font-semibold text-gray-700">Report an Issue</h2>

                        {issueSubmitted ? (
                            <div className="py-12 text-center space-y-4 animate-in zoom-in duration-500">
                                <div className="h-20 w-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Issue Reported!</h3>
                                <p className="text-sm text-gray-500 max-w-xs mx-auto font-medium">Your complaint has been transmitted to the admin dashboard for immediate attention.</p>
                                <button
                                    onClick={() => {
                                        setIssueSubmitted(false);
                                        setImagePreview(null);
                                    }}
                                    className="text-purple-600 text-xs font-black uppercase tracking-widest pt-4 hover:underline"
                                >
                                    Report Another Issue
                                </button>
                            </div>
                        ) : (
                            <form className="space-y-4" onSubmit={(e) => {
                                e.preventDefault();
                                addComplaint({
                                    ...issueData,
                                    resident: "Parthiban",
                                    image: imagePreview
                                });
                                setIssueSubmitted(true);
                                setIssueData({ category: 'Plumbing', title: '', description: '' });
                            }}>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">Category</label>
                                    <div className="relative">
                                        <select
                                            value={issueData.category}
                                            onChange={(e) => setIssueData({ ...issueData, category: e.target.value })}
                                            className="w-full h-11 px-4 bg-white border border-gray-200 rounded-lg text-xs font-medium appearance-none outline-none focus:border-purple-600 cursor-pointer"
                                        >
                                            <option>Plumbing</option>
                                            <option>Electrical</option>
                                            <option>Service</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">Issue Title</label>
                                    <input
                                        value={issueData.title}
                                        onChange={(e) => setIssueData({ ...issueData, title: e.target.value })}
                                        placeholder="Brief description of the issue"
                                        className="w-full h-11 px-4 bg-white border border-gray-200 rounded-lg text-xs font-medium outline-none focus:border-purple-600"
                                        required
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">Detailed Description</label>
                                    <textarea
                                        rows="4"
                                        value={issueData.description}
                                        onChange={(e) => setIssueData({ ...issueData, description: e.target.value })}
                                        placeholder="Provide detailed information about the issue"
                                        className="w-full p-4 bg-white border border-gray-200 rounded-lg text-xs font-medium outline-none focus:border-purple-600 resize-none"
                                        required
                                    ></textarea>
                                </div>

                                {/* Upload Issue Photo Section */}
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">Upload Issue Photo (Optional)</label>

                                    <div className="grid grid-cols-2 gap-4">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                fileInputRef.current.setAttribute('capture', 'environment');
                                                fileInputRef.current.click();
                                            }}
                                            className="flex items-center justify-center gap-2 p-4 bg-gray-50 border border-dashed border-gray-300 rounded-xl hover:bg-gray-100 transition group"
                                        >
                                            <Camera className="h-5 w-5 text-gray-400 group-hover:text-purple-600" />
                                            <span className="text-[10px] font-bold text-gray-500 uppercase">Camera</span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                fileInputRef.current.removeAttribute('capture');
                                                fileInputRef.current.click();
                                            }}
                                            className="flex items-center justify-center gap-2 p-4 bg-gray-50 border border-dashed border-gray-300 rounded-xl hover:bg-gray-100 transition group"
                                        >
                                            <Image className="h-5 w-5 text-gray-400 group-hover:text-purple-600" />
                                            <span className="text-[10px] font-bold text-gray-500 uppercase">Gallery</span>
                                        </button>
                                    </div>

                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        accept="image/png, image/jpeg"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                if (file.size > 5 * 1024 * 1024) {
                                                    setImageError("Image size should be less than 5MB");
                                                    setTimeout(() => setImageError(''), 4000);
                                                    return;
                                                }
                                                setImageError('');
                                                const reader = new FileReader();
                                                reader.onloadend = () => {
                                                    setImagePreview(reader.result);
                                                };
                                                reader.readAsDataURL(file);
                                            }
                                        }}
                                    />

                                    {/* Image Error Message */}
                                    {imageError && (
                                        <div className="mt-3 p-2 bg-red-50 text-red-600 text-[9px] font-black uppercase tracking-widest rounded-lg border border-red-100 flex items-center gap-2">
                                            <AlertCircle className="h-3 w-3 flex-shrink-0" />
                                            {imageError}
                                        </div>
                                    )}

                                    {/* Image Preview Thumbnail */}
                                    {imagePreview && (
                                        <div className="mt-4 relative inline-block">
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                className="h-24 w-24 object-cover rounded-xl border-2 border-purple-100 shadow-sm"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setImagePreview(null)}
                                                className="absolute -top-2 -right-2 h-6 w-6 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-rose-600 transition-colors"
                                            >
                                                <X className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <button type="submit" className="w-full h-12 bg-purple-600 text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-purple-700 transition flex items-center justify-center gap-2">
                                    <MessageSquare className="h-4 w-4" /> Report an Issue
                                </button>
                            </form>
                        )}
                    </div>

                    {/* My Issues Card */}
                    <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm">
                        <h2 className="text-base font-bold text-gray-900 mb-8">My Issues</h2>
                        <div className="space-y-8">
                            {complaints.filter(c => c.resident === "Parthiban").map((issue, idx) => (
                                <React.Fragment key={issue.id}>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-3">
                                                    <span className="px-2 py-0.5 bg-purple-50 text-purple-600 text-[10px] font-bold rounded uppercase tracking-tighter">{issue.category}</span>
                                                    <h3 className="text-sm font-bold text-gray-800">{issue.title}</h3>
                                                </div>
                                                <p className="text-xs text-gray-500">{issue.description}</p>
                                                <p className="text-[10px] text-gray-400 font-medium">Created: {issue.date}</p>
                                            </div>
                                            <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase tracking-widest ${issue.status === 'Resolved' ? 'bg-emerald-50 text-emerald-600' :
                                                issue.status === 'In Progress' ? 'bg-amber-50 text-amber-600' :
                                                    'bg-rose-50 text-rose-600'
                                                }`}>
                                                {issue.status}
                                            </span>
                                        </div>
                                        {issue.image && (
                                            <div className="mt-2">
                                                <img src={issue.image} alt="Issue Attachment" className="h-16 w-16 object-cover rounded-lg border border-gray-100" />
                                            </div>
                                        )}
                                        {issue.remarks && (
                                            <div className="bg-emerald-50/50 p-3 rounded-lg flex items-center gap-2 text-emerald-700">
                                                <AlertCircle className="h-3.5 w-3.5" />
                                                <span className="text-[11px] font-bold">Admin Remarks: {issue.remarks}</span>
                                            </div>
                                        )}
                                    </div>
                                    {idx < complaints.length - 1 && <div className="h-px bg-gray-50"></div>}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    {/* Sync Banner */}
                    <div className="bg-purple-50/50 border border-purple-100 p-4 rounded-xl flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5" />
                        <div className="space-y-0.5">
                            <p className="text-[11px] font-bold text-purple-900">Auto-save enabled</p>
                            <p className="text-[10px] text-purple-600/70 font-bold">Your issue details are automatically saved as you type. Average resolution time: 48 hours.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
