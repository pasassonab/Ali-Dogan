import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, ShieldCheck, Share2, Star } from 'lucide-react';
import { AppState, Driver, RideOption } from '../types';

interface ActiveRideProps {
    appState: AppState;
    selectedRide: RideOption;
    onComplete: () => void;
}

const MOCK_DRIVER: Driver = {
    name: "Lars Eriksson",
    rating: 4.9,
    carModel: "Volvo V90",
    plate: "GBP 042",
    phone: "+46701234567",
    image: "https://randomuser.me/api/portraits/men/44.jpg"
};

export const ActiveRide: React.FC<ActiveRideProps> = ({ appState, selectedRide, onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("Looking for drivers...");
    
    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        
        if (appState === AppState.FINDING_DRIVER) {
            setStatusText(`Finding nearest ${selectedRide.name.toLowerCase()}...`);
            const timer = setTimeout(() => {
                // Simulation transition
            }, 2000);
            return () => clearTimeout(timer);
        }

        if (appState === AppState.IN_RIDE) {
            setStatusText("Ride in progress");
            interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(onComplete, 1000);
                        return 100;
                    }
                    return prev + 1; 
                });
            }, 100); 
        }

        return () => clearInterval(interval);
    }, [appState, onComplete, selectedRide.name]);

    if (appState === AppState.FINDING_DRIVER) {
        return (
            <div className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl shadow-2xl p-8 z-20 text-center">
                <div className="relative w-20 h-20 mx-auto mb-4">
                     <div className="absolute inset-0 bg-goraYellow rounded-full opacity-25 animate-ping"></div>
                     <div className="relative flex items-center justify-center w-full h-full bg-yellow-100 rounded-full text-goraBlue">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 13v6"/><path d="M9 16l3-3 3 3"/></svg>
                     </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800">{statusText}</h3>
                <p className="text-gray-500 mt-2">Please wait while we connect you to a driver.</p>
                <div className="mt-6 h-2 w-48 mx-auto bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-goraYellow animate-loading-bar"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl shadow-2xl z-20 overflow-hidden">
            {/* Driver Header */}
            <div className="bg-goraBlue text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img src={MOCK_DRIVER.image} alt={MOCK_DRIVER.name} className="w-12 h-12 rounded-full border-2 border-goraYellow" />
                        <div className="absolute -bottom-1 -right-1 bg-goraYellow text-goraBlue text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center">
                            <Star size={8} className="mr-0.5" fill="#0057A0" /> {MOCK_DRIVER.rating}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg leading-none">{MOCK_DRIVER.name}</h3>
                        <p className="text-gray-300 text-sm">{MOCK_DRIVER.carModel} • <span className="bg-white/20 px-1 rounded text-white font-mono">{MOCK_DRIVER.plate}</span></p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-goraYellow font-bold text-lg">{selectedRide.price} {selectedRide.currency}</p>
                    <p className="text-gray-300 text-xs">{selectedRide.name}</p>
                </div>
            </div>

            {/* Ride Status Body */}
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex-1">
                        <p className="text-sm text-gray-500 mb-1">Status</p>
                        <h4 className="font-bold text-gray-800 text-lg">{progress < 100 ? "En route" : "Arrived!"}</h4>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-500 mb-1">ETA</p>
                        <h4 className="font-bold text-goraBlue text-lg">14:35</h4>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-3 bg-gray-100 rounded-full mb-8 overflow-hidden">
                    <div 
                        className="absolute top-0 left-0 h-full bg-goraYellow transition-all duration-300 ease-linear"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-4 gap-4">
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 rounded-full bg-blue-50 text-goraBlue flex items-center justify-center group-hover:bg-goraBlue group-hover:text-white transition-colors">
                            <Phone size={20} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">Call</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                            <MessageCircle size={20} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">Chat</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                            <Share2 size={20} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">Share</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center group-hover:bg-gray-600 group-hover:text-white transition-colors">
                            <ShieldCheck size={20} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">Safety</span>
                    </button>
                </div>
            </div>
        </div>
    );
};