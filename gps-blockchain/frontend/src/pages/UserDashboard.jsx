import React, { useState } from 'react';
import { useBuggies } from '../hooks/useBuggies';
import VehicleMap from '../components/VehicleMap';
import BuggieCard from '../components/BuggieCard';
import { MapPin, RefreshCw, LogOut, Activity, Info, Navigation } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
    const { buggies, config, loading, error, refresh } = useBuggies();
    const [selectedBuggie, setSelectedBuggie] = useState(null);
    const navigate = useNavigate();

    return (
        <div className="flex h-screen bg-[#06060c] overflow-hidden text-white p-6 md:p-10 gap-8">
            {/* Sidebar */}
            <aside className="w-80 flex flex-col gap-6 z-20">
                <div className="glass-card p-6 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
                            <MapPin size={22} className="text-blue-400" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold leading-none text-white">Campus Fleet</h1>
                            <div className="flex items-center gap-1 mt-1">
                                <span className="text-[8px] font-bold text-gray-600 uppercase">On-Chain:</span>
                                <span className="text-[8px] font-mono font-bold text-blue-400 truncate max-w-[100px]">
                                    {config.contractAddress || '...'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
                        <div className="flex items-center justify-between mb-4 px-1">
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Vehicles</span>
                            <span className="text-xs bg-blue-500/10 text-blue-400 font-semibold px-2 py-0.5 rounded-full border border-blue-500/20">
                                {buggies.length}
                            </span>
                        </div>

                        {loading && buggies.length === 0 ? (
                            [1, 2, 3].map(i => <div key={i} className="bg-white/5 rounded-2xl h-32 mb-3 animate-pulse border border-white/5" />)
                        ) : (
                            buggies.map(b => (
                                <BuggieCard
                                    key={b.buggieId}
                                    buggie={b}
                                    isSelected={selectedBuggie?.buggieId === b.buggieId}
                                    onClick={() => setSelectedBuggie(b)}
                                />
                            ))
                        )}

                        {!loading && buggies.length === 0 && (
                            <div className="text-center py-20 text-gray-600">
                                <Activity size={48} className="mx-auto mb-4 opacity-50" />
                                <p className="text-sm font-medium">No active vehicles</p>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-medium"
                        >
                            <LogOut size={16} /> Exit
                        </button>
                        <button
                            onClick={refresh}
                            className={`p-2 rounded-lg text-gray-500 hover:bg-white/5 transition-colors ${loading ? 'animate-spin' : ''}`}
                        >
                            <RefreshCw size={18} />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Map */}
            <main className="flex-1 relative rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
                <VehicleMap buggies={buggies} selectedBuggie={selectedBuggie} />

                {/* Status Pill */}
                <div className="absolute top-6 left-6 z-[1000] flex flex-col gap-3">
                    <div className="bg-black/70 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-xs font-semibold text-gray-300">Live Updates</span>
                    </div>
                    {error && (
                        <div className="bg-red-500/10 px-4 py-2 rounded-full flex items-center gap-2 border border-red-500/20 text-red-400">
                            <Info size={14} />
                            <span className="text-xs font-semibold">{error}</span>
                        </div>
                    )}
                </div>

                {/* Selected Vehicle Panel */}
                {selectedBuggie && (
                    <div className="absolute bottom-10 left-10 right-10 z-[1000] bg-[#0f0f18]/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/10 fade-in">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-center">
                            <div className="col-span-1 border-r border-white/10 pr-8">
                                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2 block">Vehicle Details</span>
                                <h2 className="text-2xl font-black text-white leading-tight mb-2">{selectedBuggie.name}</h2>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-gray-500">{selectedBuggie.licensePlate}</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-700"></div>
                                    <span className="text-sm text-gray-500">{selectedBuggie.driver}</span>
                                </div>
                            </div>

                            <div className="col-span-2 flex justify-around">
                                <div className="text-center">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Speed</span>
                                    <div className="flex items-baseline gap-1 justify-center">
                                        <span className="text-4xl font-black text-white">{selectedBuggie.speed}</span>
                                        <span className="text-sm font-bold text-blue-400">km/h</span>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Status</span>
                                    <span className={`text-3xl font-black capitalize ${selectedBuggie.status === 'active' ? 'text-emerald-400' : 'text-amber-400'}`}>
                                        {selectedBuggie.status}
                                    </span>
                                </div>
                            </div>

                            <div className="col-span-1 text-right flex flex-col items-end gap-3">
                                <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20 text-blue-400 text-xs font-bold">
                                    <Navigation size={14} /> Secured by Blockchain
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Map Tips */}
                <div className="absolute top-6 right-6 z-[1000]">
                    <div className="bg-black/70 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-left max-w-[200px]">
                        <p className="text-xs font-bold text-gray-300 mb-2">Map Tips</p>
                        <div className="flex items-start gap-2 mb-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1"></div>
                            <p className="text-xs text-gray-500">Click a vehicle to lock focus</p>
                        </div>
                        <div className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1"></div>
                            <p className="text-xs text-gray-500">Pulsing = active vehicle</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;
