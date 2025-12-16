export enum RideType {
    ECONOMY = 'ECONOMY',
    VIP = 'VIP',
    FAMILY = 'FAMILY',
    ELECTRIC = 'ELECTRIC'
}

export interface RideOption {
    id: RideType;
    name: string;
    description: string;
    price: number;
    currency: string;
    eta: number; // minutes
    image: string;
}

export interface RouteEstimation {
    distance: string;
    duration: string;
    options: RideOption[];
    pickup: string;
    destination: string;
}

export enum AppState {
    IDLE = 'IDLE',
    ESTIMATING = 'ESTIMATING',
    SELECTING = 'SELECTING',
    FINDING_DRIVER = 'FINDING_DRIVER',
    IN_RIDE = 'IN_RIDE',
    COMPLETED = 'COMPLETED'
}

export interface Driver {
    name: string;
    rating: number;
    carModel: string;
    plate: string;
    phone: string;
    image: string;
}