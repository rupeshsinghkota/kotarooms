import { Property } from './data';

// Google Apps Script URL for fetching properties
export const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_PROPERTIES || 'https://script.google.com/macros/s/AKfycbxu9WJzJ6hZ7U6YEucAu7BuR0Bb8oJ1lVZiJw0r29Xwc8-rjM4AhY5bFxKl38fEaLOcIQ/exec';

// Mapping Keys to Readable Names (Must match keys in Script/Agent Form)
export const COACHING_NAMES: Record<string, string> = {
    ALLEN_SAMARTH: 'Allen Samarth (Indra Vihar)',
    ALLEN_SANKALP: 'Allen Sankalp (Indra Vihar)',
    ALLEN_SUPATH: 'Allen Supath (Naya Nohra)',
    ALLEN_SANGYAN: 'Allen Sangyan (Landmark)',
    ALLEN_SAFALYA: 'Allen Safalya (Talwandi)',
    ALLEN_SATYARTH: 'Allen Satyarth (Jawahar Ngr)',
    ALLEN_SABAL: 'Allen Sabal (Vigyan Ngr)',
    RESO_CG: 'Resonance CG Tower',
    RESO_CL: 'Resonance CL Tower',
    MOTION_DAKANIYA: 'Motion (Dakaniya)',
    MOTION_RGN: 'Motion (Rajeev G. Ngr)',
    PW_VIGYAN: 'Physics Wallah (Vigyan)',
    PW_LANDMARK: 'Physics Wallah (Landmark)',
    BANSAL: 'Bansal Classes',
    RELIABLE: 'Reliable Institute',
    UNACADEMY: 'Unacademy',
    CAREER_POINT: 'Career Point'
};

export async function fetchProperties(): Promise<Property[]> {
    try {
        // Fetch from Google Script (Cached for 60 seconds)
        const res = await fetch(SCRIPT_URL, { next: { revalidate: 60 } });

        if (!res.ok) throw new Error('Failed to fetch properties');

        const rawData = await res.json();

        // Transform Raw Data into valid Property objects
        const properties: Property[] = rawData.map((item: any) => {
            // Transform distances object to array and sort by proximity
            let nearbyCoachings = [];
            if (item.distances) {
                for (const [key, dist] of Object.entries(item.distances)) {
                    if (dist && dist !== '-' && COACHING_NAMES[key]) {
                        nearbyCoachings.push({
                            name: COACHING_NAMES[key],
                            distance: dist as string
                        });
                    }
                }
            }

            // Helper to parsing distance for sorting
            const parseDist = (d: string) => {
                if (d.includes('km')) return parseFloat(d) * 1000;
                if (d.includes('m')) return parseFloat(d);
                return 999999;
            };

            // Sort by nearest and take top 5
            nearbyCoachings.sort((a, b) => parseDist(a.distance) - parseDist(b.distance));
            nearbyCoachings = nearbyCoachings.slice(0, 5);

            // Dynamic Title & Description Generation
            const amenitiesList = Array.isArray(item.features)
                ? item.features
                : (item.features ? item.features.split(',').map((s: string) => s.trim()) : []);
            const topAmenity = amenitiesList.includes('AC') ? 'with AC' : amenitiesList.includes('Cooler') ? 'with Cooler' : '';

            const generatedTitle = `${item.gender} ${item.type} ${topAmenity} in ${item.area}`;

            const coachingText = nearbyCoachings.length > 0
                ? `Walking distance to ${nearbyCoachings[0].name} (${nearbyCoachings[0].distance}).`
                : '';

            const generatedDesc = `Premium verified ${item.gender} ${item.type} located in ${item.area}. ` +
                `Monthly rent starts at ₹${item.price}. ` +
                `${coachingText} ` +
                `Amenities include: ${amenitiesList.slice(0, 5).join(', ')}. ` +
                `Secure environment with ${amenitiesList.includes('CCTV') ? 'CCTV surveillance' : '24x7 security'}.`;

            return {
                id: item.id,
                title: generatedTitle, // Use generated if manual title missing
                type: item.type,
                gender: item.gender,
                area: item.area,
                address: 'Verified Property (Address hidden for privacy)', // Redacted by API, double ensured here
                price: Number(item.price) || 0,
                per: 'month',
                securityDeposit: Number(item.securityDeposit) || 0,
                features: item.features || [],
                images: (item.images || []).filter((img: string) => img && img.trim().length > 0).length > 0
                    ? item.images.filter((img: string) => img && img.trim().length > 0)
                    : ['/room-placeholder.jpg'],
                description: generatedDesc,
                ownerName: 'Verified Partner', // Redacted
                contactNumber: '8000421913',   // Platform WhatsApp Number
                nearbyCoachings: nearbyCoachings,
                available: true,
                googleMapLink: ''
            };
        });

        // Sort by newest first (higher ID usually means newer in this sheet append logic)
        return properties.reverse();

    } catch (error) {
        console.error('Error fetching properties:', error);
        return [];
    }
}

export async function fetchPropertyById(id: string): Promise<Property | undefined> {
    const properties = await fetchProperties();
    return properties.find(p => p.id === id);
}
