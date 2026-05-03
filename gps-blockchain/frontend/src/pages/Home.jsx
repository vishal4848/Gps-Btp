import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, MapPin, Globe, ArrowRight, Activity } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center bg-mesh px-6 md:px-12 py-12 overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/10 blur-[120px] rounded-full animate-float"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/5 blur-[150px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>

            <div className="relative z-10 w-full max-w-6xl fade-in">
                <header className="mb-20 text-center">
                    <div className="inline-flex items-center gap-3 px-4 py-2 glass-card mb-8 border-white/10">
                        <Activity size={16} className="text-blue-400" />
                        <span className="text-xs font-semibold tracking-wider text-gray-400">IIT Jammu Smart Transport</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-none">
                        <span className="text-white">CAMPUS</span><br />
                        <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">FLEET TRACKER</span>
                    </h1>

                    <p className="max-w-xl mx-auto text-gray-500 text-lg leading-relaxed">
                        Real-time GPS monitoring for IIT Jammu's campus fleet. Easy, secure, and live tracking for everyone.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* User Entry */}
                    <div
                        onClick={() => navigate('/user')}
                        className="glass-card glass-card-interactive p-10 cursor-pointer group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-blue-400">
                            <Globe size={120} />
                        </div>

                        <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-8 border border-blue-500/20 group-hover:bg-blue-600 transition-colors">
                            <Users size={28} className="text-blue-400 group-hover:text-white" />
                        </div>

                        <h2 className="text-3xl font-bold text-white mb-4">Passenger View</h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-xs">
                            Monitor the campus fleet in real-time. See where vehicles are and optimize your commute.
                        </p>

                        <div className="flex items-center gap-3 text-blue-400 font-semibold text-sm">
                            Open Map <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                        </div>
                    </div>

                    {/* Admin Entry */}
                    <div
                        onClick={() => navigate('/admin')}
                        className="glass-card glass-card-interactive p-10 cursor-pointer group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-emerald-400">
                            <Shield size={120} />
                        </div>

                        <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-emerald-600 transition-colors">
                            <Shield size={28} className="text-gray-400 group-hover:text-white" />
                        </div>

                        <h2 className="text-3xl font-bold text-white mb-4">Fleet Management</h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-xs">
                            Manage the vehicle registry, update statuses, and monitor system health.
                        </p>

                        <button className="btn-modern btn-modern-primary w-full justify-center">
                            Administrator Login
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Home;
