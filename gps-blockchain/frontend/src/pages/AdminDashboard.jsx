import React, { useState } from 'react';
import { useBuggies } from '../hooks/useBuggies';
import VehicleMap from '../components/VehicleMap';
import BuggieCard from '../components/BuggieCard';
import AddBuggieModal from '../components/AddBuggieModal';
import {
    ShieldCheck, RefreshCw, LogOut, Plus,
    Trash2, QrCode, BarChart3, Settings, AlertTriangle,
    Zap, Database, Server, Hexagon, Navigation
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { buggies, config, loading, error, registerBuggie, deleteBuggie, updateStatus, refresh } = useBuggies();
    const [selectedBuggie, setSelectedBuggie] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [activeTab, setActiveTab] = useState('tracking');
    const navigate = useNavigate();

    const handleDelete = async (id) => {
        if (window.confirm(`Are you sure you want to delete vehicle ${id}?`)) {
            try {
                await deleteBuggie(id);
                setSelectedBuggie(null);
            } catch (err) {
                alert(err);
            }
        }
    };

    const handleStatusChange = async (id, status) => {
        try {
            await updateStatus(id, status);
        } catch (err) {
            alert(err);
        }
    };

    return (
        <div className="flex flex-col h-screen bg-[#06060c] overflow-hidden text-white p-6 md:p-10 gap-6">
            {/* Header */}
            <header className="glass-card px-8 py-4 flex justify-between items-center z-50">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                        <ShieldCheck size={28} className="text-blue-400" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">Fleet Management</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Contract:</span>
                            <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                                {config.contractAddress || 'Loading...'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Tab Switcher */}
                <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/5 mx-auto">
                    <button
                        onClick={() => setActiveTab('tracking')}
                        className={`relative px-8 py-2 rounded-xl text-sm font-semibold transition-all z-10 ${activeTab === 'tracking' ? 'text-white bg-blue-600 shadow-lg shadow-blue-500/20' : 'text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        Live Map
                    </button>
                    <button
                        onClick={() => setActiveTab('management')}
                        className={`relative px-8 py-2 rounded-xl text-sm font-semibold transition-all z-10 ${activeTab === 'management' ? 'text-white bg-blue-600 shadow-lg shadow-blue-500/20' : 'text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        System
                    </button>
                </div>

                <div className="flex items-center gap-6">
                    <div className="text-right hidden md:block">
                        <p className="text-xs font-semibold text-gray-500">System Status</p>
                        <div className="flex items-center gap-2 justify-end mt-1">
                            <span className="text-xs text-emerald-400 font-bold">Online</span>
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="btn-modern btn-modern-outline py-2"
                    >
                        <LogOut size={16} /> Exit
                    </button>
                </div>
            </header>

            {/* Main */}
            <main className="flex-1 flex gap-6 overflow-hidden">
                {/* Sidebar */}
                <aside className="w-96 flex flex-col gap-4">
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-6 border-l-4 border-l-blue-500 relative overflow-hidden">
                            <BarChart3 size={40} className="absolute -right-2 -bottom-2 text-white/5" />
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Total Vehicles</span>
                            <p className="text-4xl font-black text-white">{buggies.length}</p>
                        </div>
                        <div className="glass-card p-6 border-l-4 border-l-emerald-500 relative overflow-hidden">
                            <Zap size={40} className="absolute -right-2 -bottom-2 text-white/5" />
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Active Now</span>
                            <p className="text-4xl font-black text-emerald-400">{buggies.filter(b => b.status === 'active').length}</p>
                        </div>
                    </div>

                    {/* Vehicle List */}
                    <div className="glass-card p-6 flex-1 flex flex-col overflow-hidden">
                        <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
                            <h2 className="text-sm font-bold text-gray-300 flex items-center gap-2">
                                <Database size={16} className="text-blue-400" />
                                Vehicle Database
                            </h2>
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="w-10 h-10 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-colors flex items-center justify-center group"
                            >
                                <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                            </button>
                        </div>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl mb-4 text-xs text-red-400 font-bold flex gap-2 items-center">
                                <AlertTriangle size={14} /> {error}
                            </div>
                        )}

                        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
                            {buggies.map(b => (
                                <div key={b.buggieId} className="relative">
                                    <BuggieCard
                                        buggie={b}
                                        isSelected={selectedBuggie?.buggieId === b.buggieId}
                                        onClick={() => setSelectedBuggie(b)}
                                    />
                                    {activeTab === 'management' && (
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDelete(b.buggieId); }}
                                            className="absolute top-4 right-4 p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors border border-red-500/20"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            ))}
                            {buggies.length === 0 && !loading && (
                                <div className="text-center py-20 text-gray-600">
                                    <Server size={48} className="mx-auto mb-4 opacity-50" />
                                    <p className="text-sm font-medium">Database Empty</p>
                                </div>
                            )}
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <section className="flex-1 rounded-3xl overflow-hidden border border-white/5 relative">
                    {activeTab === 'tracking' ? (
                        <div className="h-full relative">
                            <VehicleMap buggies={buggies} selectedBuggie={selectedBuggie} />

                            {/* Live pill */}
                            <div className="absolute top-6 left-6 z-[1000]">
                                <div className="bg-black/70 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span className="text-xs font-semibold text-gray-300">Live Updates</span>
                                </div>
                            </div>

                            {/* Selected Vehicle */}
                            {selectedBuggie && (
                                <div className="absolute top-20 left-6 bg-[#0f0f18]/95 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/10 max-w-sm fade-in z-[1000]">
                                    <header className="flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                                            <Hexagon size={24} className="text-blue-400" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white text-lg leading-tight">{selectedBuggie.name}</h3>
                                            <p className="text-xs text-gray-500">ID: {selectedBuggie.buggieId}</p>
                                        </div>
                                    </header>

                                    <div className="space-y-3 mb-6 bg-white/5 p-4 rounded-2xl border border-white/5">
                                        <div className="flex justify-between items-center py-1">
                                            <span className="text-xs font-semibold text-gray-500">Type</span>
                                            <span className="text-sm font-bold text-white capitalize">{selectedBuggie.type}</span>
                                        </div>
                                        <div className="flex justify-between items-center py-1">
                                            <span className="text-xs font-semibold text-gray-500">Speed</span>
                                            <span className="text-sm font-bold text-blue-400">{selectedBuggie.speed} km/h</span>
                                        </div>
                                        <div className="flex justify-between items-center py-1">
                                            <span className="text-xs font-semibold text-gray-500">Status</span>
                                            <span className={`text-sm font-bold capitalize ${selectedBuggie.status === 'active' ? 'text-emerald-400' : 'text-amber-400'}`}>{selectedBuggie.status}</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => handleStatusChange(selectedBuggie.buggieId, 'active')}
                                            className={`text-xs px-4 py-3 rounded-xl font-bold transition-all ${selectedBuggie.status === 'active'
                                                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                                                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                                                }`}
                                        >
                                            Mark Active
                                        </button>
                                        <button
                                            onClick={() => handleStatusChange(selectedBuggie.buggieId, 'maintenance')}
                                            className={`text-xs px-4 py-3 rounded-xl font-bold transition-all ${selectedBuggie.status === 'maintenance'
                                                ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20'
                                                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                                                }`}
                                        >
                                            Maintenance
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-full p-12 bg-[#0a0a14] flex flex-col items-center justify-center overflow-y-auto">
                            <div className="max-w-4xl w-full">
                                <div className="flex items-center gap-6 mb-12">
                                    <div className="w-16 h-16 glass-card flex items-center justify-center">
                                        <Settings className="text-gray-500 animate-spin" style={{ animationDuration: '8s' }} size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-bold text-white">System Dashboard</h2>
                                        <p className="text-gray-500 text-sm mt-1">Platform health and configuration</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="glass-card p-8">
                                        <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-white">
                                            <QrCode size={20} className="text-blue-400" /> Vehicle Passcodes
                                        </h3>
                                        <p className="text-gray-500 text-sm leading-relaxed mb-8">
                                            Scan to verify vehicle registry status. Data is cryptographically secured.
                                        </p>
                                        <div className="bg-white p-6 w-48 h-48 rounded-2xl mx-auto flex items-center justify-center border-4 border-blue-500/20 mb-8">
                                            <QrCode size={120} className="text-gray-900" />
                                        </div>
                                        <button className="btn-modern btn-modern-outline w-full justify-center">Print QR Code</button>
                                    </div>

                                    <div className="glass-card p-8">
                                        <h3 className="text-lg font-bold mb-6 text-white">Server Status</h3>
                                        <div className="space-y-6">
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
                                                    <span>API Latency</span>
                                                    <span className="text-emerald-400">Excellent</span>
                                                </div>
                                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                    <div className="h-full bg-emerald-500 w-[95%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.4)]"></div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
                                                    <span>Database Load</span>
                                                    <span className="text-blue-400">Normal</span>
                                                </div>
                                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-500 w-[30%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.4)]"></div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-10 bg-black/40 p-5 rounded-2xl border border-white/5">
                                            <p className="text-xs font-mono text-gray-500 leading-relaxed">
                                                [SERVER]: Local Node running on Port 4000<br />
                                                [DB]: Blockchain connection OK<br />
                                                [SYNC]: Last block checked 2s ago<br />
                                                <span className="text-emerald-400 animate-pulse font-bold mt-2 inline-block">● System healthy</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </section>
            </main>

            <AddBuggieModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                onAdd={registerBuggie}
            />
        </div>
    );
};

export default AdminDashboard;
