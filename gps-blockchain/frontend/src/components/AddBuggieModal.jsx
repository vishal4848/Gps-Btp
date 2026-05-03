import React, { useState } from 'react';
import { X, Save, Car, CreditCard, User, Users, Activity } from 'lucide-react';

const AddBuggieModal = ({ isOpen, onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        buggieId: '',
        name: '',
        licensePlate: '',
        driver: '',
        capacity: '8',
        type: 'electric'
    });
    const [submitting, setSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await onAdd(formData);
            onClose();
        } catch (err) {
            alert(err);
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-colors outline-none text-white placeholder-gray-600";

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="glass-card w-full max-w-xl p-10 fade-in">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Car className="text-blue-400" /> Register New Vehicle
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-500">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                <Activity size={12} /> Vehicle ID
                            </label>
                            <input required className={inputClass + " font-mono"} placeholder="IITJBG1001"
                                value={formData.buggieId} onChange={e => setFormData({ ...formData, buggieId: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                <Car size={12} /> Vehicle Name
                            </label>
                            <input required className={inputClass} placeholder="Campus Shuttle 01"
                                value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                <CreditCard size={12} /> License Plate
                            </label>
                            <input required className={inputClass + " uppercase"} placeholder="JK08AB1234"
                                value={formData.licensePlate} onChange={e => setFormData({ ...formData, licensePlate: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                <User size={12} /> Assigned Driver
                            </label>
                            <input required className={inputClass} placeholder="Rajesh Kumar"
                                value={formData.driver} onChange={e => setFormData({ ...formData, driver: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                <Users size={12} /> Seating Capacity
                            </label>
                            <input type="number" required className={inputClass} placeholder="8"
                                value={formData.capacity} onChange={e => setFormData({ ...formData, capacity: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                <Activity size={12} /> Vehicle Type
                            </label>
                            <select className={inputClass + " appearance-none"}
                                value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}>
                                <option value="electric">⚡ Electric</option>
                                <option value="diesel">🛢️ Diesel</option>
                                <option value="gas">⛽ Gas</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-6 flex gap-4">
                        <button type="button" onClick={onClose} className="btn-modern btn-modern-outline flex-1 py-4">
                            Cancel
                        </button>
                        <button type="submit" disabled={submitting}
                            className="btn-modern btn-modern-primary flex-1 py-4 flex items-center justify-center gap-2">
                            <Save size={18} /> {submitting ? 'Saving...' : 'Save to Blockchain'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBuggieModal;
