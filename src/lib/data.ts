export interface Property {
    id: string;
    title: string;
    type: 'Hostel' | 'PG' | 'Flat';
    gender: 'Boys' | 'Girls' | 'Co-ed';
    area: string;
    address: string;
    price: number;
    per?: 'month' | 'year';
    securityDeposit?: number;
    features: string[];
    images: string[];
    description?: string;
    ownerName: string;
    contactNumber: string;

    nearbyCoachings: { name: string; distance: string }[];
    googleMapLink?: string;
    available: boolean;
}

export const areas = [
    "Talwandi",
    "Jawahar Nagar",
    "Vigyan Nagar",
    "Mahaveer Nagar I",
    "Mahaveer Nagar II",
    "Mahaveer Nagar III",
    "Mahaveer Nagar Vistaar",
    "Indra Vihar",
    "Rajiv Gandhi Nagar",
    "Kunhadi (Landmark City)",
    "Dadabari",
    "Keshavpura",
    "Basant Vihar",
    "Shrinath Puram",
    "Borkhera",
    "Baran Road",
    "Swami Vivekananda Nagar",
    "Coral Park"
];

export const coachingCenters = [
    "Allen Samarth (Indra Vihar)",
    "Allen Supath (Naya Nohra)",
    "Resonance (Vigyan Nagar)",
    "Motion ( Dakaniya)",
    "Bansal Classes (Road No. 1)"
];

export const properties: Property[] = [
    {
        id: '1',
        title: 'Premium Boys Hostel (Ref: KR-101)',
        type: 'Hostel',
        gender: 'Boys',
        area: 'Talwandi',
        price: 12000,
        securityDeposit: 5000,
        available: true,
        images: ['/room-modern.png'],
        address: 'Sector-A, Talwandi, Kota',
        features: ['AC', 'Wi-Fi', 'Food', 'Laundry', 'Power Backup', 'Biometric Entry'],
        description: 'Newly constructed premium hostel with hotel-like amenities. Walking distance to Allen and Resonance.',
        ownerName: 'KotaRooms Partner',
        contactNumber: '919876543210', // Platform Number
        nearbyCoachings: [
            { name: 'Allen Samarth', distance: '400m' },
            { name: 'Resonance CG Tower', distance: '1.2km' }
        ]
    },
    {
        id: '2',
        title: 'Affordable Girls PG (Ref: KR-102)',
        type: 'PG',
        gender: 'Girls',
        area: 'Landmark City',
        price: 8500,
        available: true,
        images: ['/room-pg-girls.png'],
        address: 'Landmark City, Kunhari, Kota',
        features: ['Cooler', 'Wi-Fi', 'Home Food', 'CCTV', 'Warden'],
        description: 'Safe and secure environment for girls. Home-cooked food and friendly owners.',
        ownerName: 'KotaRooms Partner',
        contactNumber: '919876543210',
        nearbyCoachings: [
            { name: 'Allen Sangyan', distance: '200m' }
        ]
    },
    {
        id: '3',
        title: 'Economy Boys Hostel (Ref: KR-103)',
        type: 'Hostel',
        gender: 'Boys',
        area: 'Indra Vihar',
        price: 6000,
        available: true,
        images: ['/room-hostel-boys.png'],
        address: 'Indra Vihar, Near Airport, Kota',
        features: ['Cooler', 'RO Water', 'Cycle Stand', 'No Food'],
        description: 'Budget-friendly option for students who prefer self-cooking or tiffin service.',
        ownerName: 'KotaRooms Partner',
        contactNumber: '919876543210',
        nearbyCoachings: [
            { name: 'Allen Sankalp', distance: '800m' },
            { name: 'Physics Wallah', distance: '1.5km' }
        ]
    },
    {
        id: '4',
        title: 'Luxury Co-ed Flat (Ref: KR-104)',
        type: 'Flat',
        gender: 'Co-ed',
        area: 'Coral Park',
        price: 15000,
        available: false,
        images: ['/room-modern.png'],
        address: 'Coral Park, Kota',
        features: ['Fully Furnished', 'AC', 'Kitchen', 'Fridge', 'Parking'],
        description: 'Independent 1BHK flat for students seeking privacy and comfort.',
        ownerName: 'KotaRooms Partner',
        contactNumber: '919876543210',
        nearbyCoachings: [
            { name: 'Allen Supath', distance: '1.0km' }
        ]
    },
    {
        id: '5',
        title: 'Standard Boys PG (Ref: KR-105)',
        type: 'PG',
        gender: 'Boys',
        area: 'Vigyan Nagar',
        price: 7500,
        available: true,
        images: ['/room-hostel-boys.png'],
        address: 'Main Road, Vigyan Nagar, Kota',
        features: ['Wi-Fi', 'Food', 'Daily Cleaning'],
        description: 'Well-ventilated rooms on the main road with easy access to autos and shops.',
        ownerName: 'KotaRooms Partner',
        contactNumber: '919876543210',
        nearbyCoachings: [
            { name: 'Allen Safalya', distance: '2.5km' }
        ]
    },
    {
        id: '6',
        title: 'Premium Girls Hostel (Ref: KR-106)',
        type: 'Hostel',
        gender: 'Girls',
        area: 'Jawahar Nagar',
        price: 13500,
        available: true,
        images: ['/room-pg-girls.png'],
        address: 'Jawahar Nagar District Centre, Kota',
        features: ['AC', 'Lift', 'Mess', 'Gym', 'Library'],
        description: 'Top-tier facilities including a dedicated library and gym for fitness enthusiasts.',
        ownerName: 'KotaRooms Partner',
        contactNumber: '919876543210',
        nearbyCoachings: [
            { name: 'Resonance', distance: '600m' },
            { name: 'Bansal Classes', distance: '900m' }
        ]
    }
];
