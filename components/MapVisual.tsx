import React from 'react';

interface MapVisualProps {
    status: string;
}

// Using a high-quality abstract map image for background
const MAP_IMAGE = "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop";

export const MapVisual: React.FC<MapVisualProps> = ({ status }) => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-gray-200">
            <img 
                src={MAP_IMAGE} 
                alt="Map Background" 
                className="w-full h-full object-cover opacity-80 filter grayscale-[20%]"
            />
            
            {/* Simulated Route Line or Pulse based on status */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center pointer-events-none">
                <div className="relative w-64 h-64">
                    {/* User Location Pulse */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-goraBlue rounded-full shadow-lg ring-4 ring-goraBlue/30 animate-pulse z-10"></div>
                    
                    {/* Fake Taxi Icons moving around */}
                    <div className="absolute top-10 left-10 text-2xl transition-all duration-1000 animate-bounce">🚖</div>
                    <div className="absolute bottom-20 right-10 text-2xl transition-all duration-1000 animate-pulse delay-75">🚖</div>
                    <div className="absolute top-20 right-32 text-2xl transition-all duration-1000 delay-150">🚖</div>
                </div>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-goraBg/90 pointer-events-none" />
        </div>
    );
};