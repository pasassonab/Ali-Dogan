import React, { useState } from 'react';
import { Search, MapPin, Navigation, Loader2 } from 'lucide-react';
import { RideOption, RouteEstimation, AppState } from '../types';

interface BookingSheetProps {
    appState: AppState;
    onEstimate: (pickup: string, dropoff: string) => void;
    onSelectRide: (option: RideOption) => void;
    estimation: RouteEstimation | null;
}

export const BookingSheet: React.FC<BookingSheetProps> = ({ 
    appState, 
    onEstimate, 
    onSelectRide, 
    estimation 
}) => {
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (pickup && dropoff) {
            onEstimate(pickup, dropoff);
        }
    };

    const isEstimating = appState === AppState.ESTIMATING;

    return (
        <div className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.1)] z-20 transition-all duration-300 max-h-[80vh] overflow-y-auto">
            <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mt-3 mb-6"></div>
            
            {!estimation ? (
                // Input Form
                <div className="px-6 pb-8">
                    <h2 className="text-2xl font-bold text-goraBlue mb-6">Where to?</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <div className="absolute left-4 top-3.5 text-goraBlue">
                                <Navigation size={20} />
                            </div>
                            <input 
                                type="text"
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                                placeholder="Pickup location (e.g. Centralstationen)"
                                className="w-full bg-goraBg p-3 pl-12 rounded-xl border border-transparent focus:border-goraBlue focus:bg-white transition-colors outline-none text-gray-800 font-medium"
                            />
                        </div>
                        
                        <div className="relative">
                            <div className="absolute left-4 top-3.5 text-red-500">
                                <MapPin size={20} />
                            </div>
                            <input 
                                type="text"
                                value={dropoff}
                                onChange={(e) => setDropoff(e.target.value)}
                                placeholder="Destination (e.g. Liseberg)"
                                className="w-full bg-goraBg p-3 pl-12 rounded-xl border border-transparent focus:border-goraBlue focus:bg-white transition-colors outline-none text-gray-800 font-medium"
                            />
                        </div>

                        <button 
                            type="submit"
                            disabled={!pickup || !dropoff || isEstimating}
                            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 mt-4
                                ${!pickup || !dropoff 
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                                    : 'bg-goraYellow text-goraBlue hover:brightness-105 active:scale-[0.98] transition-all'
                                }`}
                        >
                            {isEstimating ? (
                                <>
                                    <Loader2 className="animate-spin" /> Calculating...
                                </>
                            ) : (
                                'See Prices'
                            )}
                        </button>
                    </form>
                    
                    {/* Recent or Suggested */}
                    <div className="mt-8">
                        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Favorites</h3>
                        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                            {['Home', 'Work', 'Airport', 'Mall'].map((item) => (
                                <button key={item} className="px-4 py-2 bg-gray-50 rounded-full border border-gray-200 text-gray-600 text-sm font-medium whitespace-nowrap hover:border-goraYellow hover:bg-yellow-50 transition-colors"
                                onClick={() => {
                                    if(!pickup) setPickup("Current Location");
                                    setDropoff(item);
                                }}>
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                // Ride Selection
                <div className="px-6 pb-8">
                    <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4">
                        <div>
                            <p className="text-gray-500 text-sm">Route Estimate</p>
                            <h3 className="font-bold text-lg text-gray-800">{estimation.duration} <span className="text-gray-400 font-normal">• {estimation.distance}</span></h3>
                        </div>
                        <button 
                            onClick={() => onEstimate(pickup, dropoff)} 
                            className="text-sm text-goraBlue font-medium hover:underline"
                        >
                            Change
                        </button>
                    </div>

                    <div className="space-y-3">
                        {estimation.options.map((option) => (
                            <button 
                                key={option.id}
                                onClick={() => onSelectRide(option)}
                                className="w-full flex items-center p-3 rounded-xl border border-gray-100 hover:border-goraYellow hover:bg-yellow-50 active:bg-yellow-100 transition-all group"
                            >
                                <img src={option.image} alt={option.name} className="w-16 h-16 object-contain" />
                                <div className="flex-1 text-left px-4">
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold text-gray-800">{option.name}</h4>
                                        <span className="text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">{option.eta} min</span>
                                    </div>
                                    <p className="text-sm text-gray-500">{option.description}</p>
                                </div>
                                <div className="text-right">
                                    <span className="block text-lg font-bold text-goraBlue">{option.price} {option.currency}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};