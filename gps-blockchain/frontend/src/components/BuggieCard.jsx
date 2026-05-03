import React from 'react';
import { Zap, Wrench, Ban, Clock, ArrowUpRight } from 'lucide-react';

const BuggieCard = ({ buggie, isSelected, onClick }) => {
    const getStatusIcon = (status) => {
        switch (status) {
            case 'active': return <Zap size={14} className="text-emerald-400" />;
            case 'maintenance': return <Wrench size={14} className="text-amber-400" />;
            default: return <Ban size={14} className="text-red-400" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'maintenance': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            default: return 'text-red-400 bg-red-400/10 border-red-400/20';
        }
    };

    return (
        <div
            onClick={onClick}
            className={`bg-[#0f0f18] rounded-2xl p-5 cursor-pointer mb-3 relative overflow-hidden group transition-all duration-200 hover:bg-[#16162a] ${isSelected ? 'border-blue-500 ring-1 ring-blue-500/40 bg-[#16162a]' : 'border-white/5 border'
                }`}
        >
            <div className="flex justify-between items-start mb-4">
                <div className="max-w-[160px]">
                    <h3 className="font-bold text-white text-base tracking-tight truncate">{buggie.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">ID: {buggie.buggieId}</p>
                </div>
                <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md border text-xs font-semibold capitalize ${getStatusColor(buggie.status)}`}>
                    {getStatusIcon(buggie.status)}
                    {buggie.status}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="block text-xs text-gray-500 font-medium mb-1">Speed</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-base font-bold text-white">{buggie.speed}</span>
                        <span className="text-xs text-gray-600">km/h</span>
                    </div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="block text-xs text-gray-500 font-medium mb-1">Capacity</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-base font-bold text-white">{buggie.capacity}</span>
                        <span className="text-xs text-gray-600">seats</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-2 mt-2 pt-3 border-t border-white/5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Clock size={12} />
                        <span>{new Date(buggie.lastUpdate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <ArrowUpRight size={16} className={`transition-transform duration-300 ${isSelected ? 'translate-x-0 opacity-100 text-blue-400' : 'translate-x-2 opacity-0'}`} />
                </div>
                
                {/* Blockchain Proof */}
                <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-md border border-white/5 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                    <span className="text-[10px] font-mono text-gray-500 truncate">
                        TX: {buggie.lastTxHash ? `${buggie.lastTxHash.slice(0, 10)}...${buggie.lastTxHash.slice(-6)}` : 'Genesis'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default BuggieCard;
