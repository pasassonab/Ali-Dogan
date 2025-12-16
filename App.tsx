import React, { useState, useCallback } from 'react';
import { MapVisual } from './components/MapVisual';
import { BookingSheet } from './components/BookingSheet';
import { ActiveRide } from './components/ActiveRide';
import { estimateRoute } from './services/geminiService';
import { AppState, RideOption, RouteEstimation } from './types';
import { Menu, Bell } from 'lucide-react';

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>(AppState.IDLE);
    const [estimation, setEstimation] = useState<RouteEstimation | null>(null);
    const [selectedRide, setSelectedRide] = useState<RideOption | null>(null);

    const handleEstimate = useCallback(async (pickup: string, dropoff: string) => {
        setAppState(AppState.ESTIMATING);
        setEstimation(null); // Reset previous
        const result = await estimateRoute(pickup, dropoff);
        setEstimation(result);
        setAppState(AppState.SELECTING);
    }, []);

    const handleSelectRide = (option: RideOption) => {
        setSelectedRide(option);
        setAppState(AppState.FINDING_DRIVER);
        
        // Simulate finding driver delay
        setTimeout(() => {
            setAppState(AppState.IN_RIDE);
        }, 3000);
    };

    const handleRideComplete = () => {
        setAppState(AppState.COMPLETED);
        // Reset after a delay
        setTimeout(() => {
            setAppState(AppState.IDLE);
            setEstimation(null);
            setSelectedRide(null);
        }, 3000);
    };

    const handleBackToSearch = () => {
        setAppState(AppState.IDLE);
        setEstimation(null);
    }

    return (
        <div className="relative w-full h-full bg-goraBg overflow-hidden font-sans text-gray-900">
            {/* Header / Top Bar */}
            <div className="absolute top-0 left-0 w-full z-10 p-4 flex justify-between items-center pointer-events-none">
                <button className="bg-white p-3 rounded-full shadow-md pointer-events-auto hover:bg-gray-100 transition-colors">
                    <Menu size={24} color="#0057A0" />
                </button>
                <div className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full shadow-sm border border-white/50">
                    <span className="font-bold text-goraBlue tracking-wider text-lg">GORA</span>
                </div>
                <button className="bg-white p-3 rounded-full shadow-md pointer-events-auto hover:bg-gray-100 transition-colors">
                    <Bell size={24} color="#0057A0" />
                </button>
            </div>

            {/* Map Visual Layer */}
            <MapVisual status={appState} />

            {/* Interaction Layer */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                {/* Content depends on state */}
                
                {/* Booking Flow */}
                {(appState === AppState.IDLE || appState === AppState.ESTIMATING || appState === AppState.SELECTING) && (
                    <div className="pointer-events-auto w-full h-full">
                         <BookingSheet 
                            appState={appState}
                            onEstimate={handleEstimate}
                            onSelectRide={handleSelectRide}
                            estimation={estimation}
                         />
                         {appState === AppState.SELECTING && (
                             <button 
                                onClick={handleBackToSearch}
                                className="absolute top-24 left-4 bg-white p-2 rounded-full shadow-lg pointer-events-auto z-20 text-sm font-bold text-goraBlue"
                             >
                                ← Back
                             </button>
                         )}
                    </div>
                )}

                {/* Active Ride Flow */}
                {(appState === AppState.FINDING_DRIVER || appState === AppState.IN_RIDE) && selectedRide && (
                    <div className="pointer-events-auto w-full h-full">
                        <ActiveRide 
                            appState={appState}
                            selectedRide={selectedRide}
                            onComplete={handleRideComplete}
                        />
                    </div>
                )}

                {/* Completion Modal */}
                {appState === AppState.COMPLETED && (
                    <div className="absolute inset-0 bg-goraBlue/50 flex items-center justify-center pointer-events-auto backdrop-blur-sm z-30">
                        <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm w-full mx-4 transform animate-bounce-in">
                            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-goraBlue mb-2">Ride Completed</h2>
                            <p className="text-gray-500 mb-6">Thank you for riding with GORA!</p>
                            <div className="text-3xl font-bold text-gray-900 mb-6">{selectedRide?.price} {selectedRide?.currency}</div>
                            <button className="w-full bg-goraYellow text-goraBlue font-bold py-3 rounded-xl hover:brightness-105 transition-all">
                                Rate & Close
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;