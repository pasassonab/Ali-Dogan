import { GoogleGenAI, Type, Schema } from "@google/genai";
import { RideType, RideOption, RouteEstimation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define the schema for the response
const estimationSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        distance: { type: Type.STRING, description: "Estimated distance (e.g., '5.2 km')" },
        duration: { type: Type.STRING, description: "Estimated duration (e.g., '15 min')" },
        economyPrice: { type: Type.INTEGER, description: "Price for Economy ride in SEK" },
        vipPrice: { type: Type.INTEGER, description: "Price for VIP ride in SEK" },
        familyPrice: { type: Type.INTEGER, description: "Price for Family ride in SEK" },
        electricPrice: { type: Type.INTEGER, description: "Price for Electric ride in SEK" },
        pickupFormatted: { type: Type.STRING, description: "Formatted pickup address" },
        destinationFormatted: { type: Type.STRING, description: "Formatted destination address" }
    },
    required: ["distance", "duration", "economyPrice", "vipPrice", "familyPrice", "electricPrice", "pickupFormatted", "destinationFormatted"]
};

export const estimateRoute = async (pickup: string, destination: string): Promise<RouteEstimation> => {
    try {
        const model = "gemini-2.5-flash";
        const prompt = `
            Estimate route and prices for a taxi app in Gothenburg (Göteborg), Sweden.
            Pickup: "${pickup}"
            Destination: "${destination}"
            
            Currency: SEK (kr).
            
            Vehicle Categories:
            1. Economy: Standard hatchback/sedan. Affordable.
            2. VIP: Luxury sedan (Mercedes E-Class, Tesla Model S). Premium pricing.
            3. Family: Minivan/Van (7+ seats). Higher base fare.
            4. Electric: 100% Electric vehicle. Similar to Economy but green.
            
            Provide realistic pricing for Gothenburg.
        `;

        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: estimationSchema,
                systemInstruction: "You are an expert taxi dispatching system for Gothenburg, Sweden. Always provide realistic routing and pricing in SEK."
            }
        });

        const data = JSON.parse(response.text || "{}");

        const options: RideOption[] = [
            {
                id: RideType.ECONOMY,
                name: "Economy",
                description: "Affordable standard ride.",
                price: data.economyPrice || 180,
                currency: "kr",
                eta: 4,
                image: "https://img.icons8.com/color/96/fiat-500.png"
            },
            {
                id: RideType.ELECTRIC,
                name: "Electric",
                description: "Eco-friendly, quiet ride.",
                price: data.electricPrice || 195,
                currency: "kr",
                eta: 5,
                image: "https://img.icons8.com/color/96/electric-vehicle.png"
            },
            {
                id: RideType.FAMILY,
                name: "Family",
                description: "Minivan for up to 6 people.",
                price: data.familyPrice || 350,
                currency: "kr",
                eta: 8,
                image: "https://img.icons8.com/color/96/shuttle.png"
            },
            {
                id: RideType.VIP,
                name: "VIP",
                description: "Premium comfort and style.",
                price: data.vipPrice || 450,
                currency: "kr",
                eta: 10,
                image: "https://img.icons8.com/color/96/sedan.png"
            }
        ];

        return {
            distance: data.distance || "Unknown",
            duration: data.duration || "Unknown",
            options,
            pickup: data.pickupFormatted || pickup,
            destination: data.destinationFormatted || destination
        };

    } catch (error) {
        console.error("Gemini estimation error:", error);
        // Fallback mockup
        return {
            distance: "5.5 km",
            duration: "15 min",
            pickup: pickup,
            destination: destination,
            options: [
                { id: RideType.ECONOMY, name: "Economy", description: "Estimation error.", price: 150, currency: "kr", eta: 4, image: "https://img.icons8.com/color/96/fiat-500.png" }
            ]
        };
    }
};