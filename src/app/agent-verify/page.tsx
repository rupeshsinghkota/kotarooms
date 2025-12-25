'use client';

import { areas } from '@/lib/data';
import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Ruler, Banknote, ShieldCheck, MapPin, Camera, CloudUpload, Loader2 } from 'lucide-react';

export default function AgentVerifyPage() {
    const [submitted, setSubmitted] = useState(false);
    const [imageUrls, setImageUrls] = useState<string[]>([]);
    const [uploading, setUploading] = useState(false);
    const [gettingLocation, setGettingLocation] = useState(false);
    const [distances, setDistances] = useState<Record<string, string>>({});

    // Form Submission State
    const [submitting, setSubmitting] = useState(false);

    // COMPREHENSIVE KOTA COACHING LANDMARKS
    const LANDMARKS = {
        // ALLEN
        ALLEN_SAMARTH: { name: 'Allen Samarth (Indra Vihar)', lat: 25.1432, lng: 75.8525 },
        ALLEN_SANKALP: { name: 'Allen Sankalp (Indra Vihar)', lat: 25.1445, lng: 75.8530 },
        ALLEN_SUPATH: { name: 'Allen Supath (Naya Nohra)', lat: 25.1850, lng: 75.9010 }, // Baran Rd
        ALLEN_SANGYAN: { name: 'Allen Sangyan (Landmark)', lat: 25.2150, lng: 75.8350 }, // Kunhari
        ALLEN_SAFALYA: { name: 'Allen Safalya (Talwandi)', lat: 25.1610, lng: 75.8580 },
        ALLEN_SATYARTH: { name: 'Allen Satyarth (Jawahar Ngr)', lat: 25.1550, lng: 75.8600 },
        ALLEN_SABAL: { name: 'Allen Sabal (Vigyan Ngr)', lat: 25.1360, lng: 75.8490 },

        // RESONANCE
        RESO_CG: { name: 'Resonance CG Tower', lat: 25.1328, lng: 75.8453 },
        RESO_CL: { name: 'Resonance CL Tower', lat: 25.1340, lng: 75.8460 },

        // MOTION
        MOTION_DAKANIYA: { name: 'Motion (Dakaniya)', lat: 25.1119, lng: 75.8624 },
        MOTION_RGN: { name: 'Motion (Rajeev G. Ngr)', lat: 25.1480, lng: 75.8510 },

        // PHYSICS WALLAH
        PW_VIGYAN: { name: 'Physics Wallah (Vigyan)', lat: 25.1350, lng: 75.8480 },
        PW_LANDMARK: { name: 'Physics Wallah (Landmark)', lat: 25.2160, lng: 75.8360 },

        // OTHERS
        BANSAL: { name: 'Bansal Classes', lat: 25.1380, lng: 75.8230 },
        RELIABLE: { name: 'Reliable Institute', lat: 25.1390, lng: 75.8240 },
        UNACADEMY: { name: 'Unacademy (Road No. 2)', lat: 25.1420, lng: 75.8400 },
        CAREER_POINT: { name: 'Career Point (Road No. 1)', lat: 25.1400, lng: 75.8300 },
    };

    // Haversine Formula (in km)
    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
        const R = 6371; // Radius of the earth in km
        const dLat = deg2rad(lat2 - lat1);
        const dLon = deg2rad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const d = R * c; // Distance in km
        return d < 1 ? `${(d * 1000).toFixed(0)}m` : `${d.toFixed(1)}km`;
    };

    const deg2rad = (deg: number) => deg * (Math.PI / 180);

    const detectLocation = () => {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser');
            return;
        }

        setGettingLocation(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                const newDistances: Record<string, string> = {};
                Object.entries(LANDMARKS).forEach(([key, landmark]) => {
                    newDistances[key] = calculateDistance(latitude, longitude, landmark.lat, landmark.lng);
                });

                setDistances(newDistances);
                setGettingLocation(false);
            },
            (error) => {
                console.error(error);
                alert('Unable to retrieve location. Please enable GPS.');
                setGettingLocation(false);
            }
        );
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);
        const uploaded: string[] = [];

        // REPLACE WITH YOUR IMGBB API KEY
        const API_KEY = 'c811c9d2ed1557fe00a38388d064e6b2';

        try {
            for (let i = 0; i < files.length; i++) {
                const formData = new FormData();
                formData.append('image', files[i]);

                // In a real app, use a server proxy to hide API key, or use Next.js API route
                const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`, {
                    method: 'POST',
                    body: formData
                });
                const data = await res.json();
                if (data.success) {
                    uploaded.push(data.data.url);
                }
            }
            setImageUrls(prev => [...prev, ...uploaded]);
        } catch (error) {
            console.error('Upload failed', error);
            alert('Image upload failed. Check API Key.');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);

        const formData = new FormData(e.currentTarget);

        // Collect all amenities
        const amenities = formData.getAll('amenities');

        // Construct Payload
        const payload = {
            timestamp: new Date().toISOString(),
            ownerName: formData.get('ownerName'),
            contact: formData.get('contact'),
            address: formData.get('address'),
            area: formData.get('area'),
            type: formData.get('type'),
            gender: formData.get('gender'),
            rentSingle: formData.get('rentSingle'),
            rentDouble: formData.get('rentDouble'),
            deposit: formData.get('deposit'),
            electricity: formData.get('electricity'),
            curfew: formData.get('curfew'),
            amenities: amenities.join(', '), // Join array to string
            distances: JSON.stringify(distances), // Store JSON for complex object
            images: imageUrls.join(', ') // Join image links
        };

        try {
            // Live Google Apps Script Web App URL
            const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_PROPERTIES || 'https://script.google.com/macros/s/AKfycbxu9WJzJ6hZ7U6YEucAu7BuR0Bb8oJ1lVZiJw0r29Xwc8-rjM4AhY5bFxKl38fEaLOcIQ/exec';

            // Send data to Google Sheets
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            setSubmitted(true);
        } catch (error) {
            alert('Error submitting form');
        } finally {
            setSubmitting(false);
        }
    };

    // Auth State
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [authError, setAuthError] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordInput.toLowerCase() === 'rinku') {
            setIsAuthenticated(true);
            setAuthError(false);
        } else {
            setAuthError(true);
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="container mx-auto px-4 py-20 min-h-[60vh] flex flex-col items-center justify-center max-w-md animate-fade-in-up">
                <div className="bg-primary/10 p-6 rounded-full mb-6">
                    <ShieldCheck className="h-16 w-16 text-primary" />
                </div>
                <h1 className="text-2xl font-bold mb-2">Agent Access Only</h1>
                <p className="text-muted-foreground text-center mb-8">
                    This area is restricted to authorized field agents for data entry.
                </p>

                <form onSubmit={handleLogin} className="w-full space-y-4">
                    <div>
                        <input
                            type="password"
                            placeholder="Enter Agent Password"
                            className="w-full p-4 rounded-xl border bg-background text-center text-lg font-bold tracking-widest placeholder:font-normal placeholder:tracking-normal focus:ring-2 ring-primary outline-none transition-all"
                            value={passwordInput}
                            onChange={(e) => setPasswordInput(e.target.value)}
                            autoFocus
                        />
                        {authError && <p className="text-red-500 text-sm text-center mt-2 font-medium">Incorrect password. Please try again.</p>}
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors shadow-lg active:scale-95"
                    >
                        Access Dashboard
                    </button>
                </form>
            </div>
        );
    }

    if (submitted) {
        return (
            <div className="container mx-auto px-4 py-20 min-h-[60vh] flex flex-col items-center justify-center text-center max-w-lg animate-fade-in-up">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-6 rounded-full mb-6">
                    <ClipboardCheck className="h-16 w-16 text-blue-600 dark:text-blue-400" />
                </div>
                <h1 className="text-3xl font-extrabold mb-4">Verification Saved!</h1>
                <p className="text-muted-foreground text-lg mb-8">
                    Good job! The property data has been logged. Admin will review and approve the listing shortly.
                </p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors"
                >
                    Verify Next Property
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-xl">
                            <ShieldCheck className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Field Agent Verification</h1>
                            <p className="text-sm text-muted-foreground">Detailed audit form for new property onboarding.</p>
                        </div>
                    </div>
                    <button onClick={() => setIsAuthenticated(false)} className="text-sm text-red-500 hover:underline">Logout</button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* Section 1: Basic Info */}
                    <div className="bg-card border p-6 rounded-2xl shadow-sm space-y-6">
                        <h2 className="text-lg font-bold border-b pb-2 flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-muted-foreground" /> Owner & Location
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Verified Owner Name</label>
                                <input name="ownerName" type="text" required className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Primary Contact</label>
                                <input name="contact" type="tel" required className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-semibold">Exact Property Address</label>
                                <textarea name="address" rows={2} required className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Zone / Area</label>
                                <select name="area" className="w-full p-3 rounded-lg border bg-background">
                                    {areas.map(a => <option key={a} value={a}>{a}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Property Type</label>
                                <select name="type" className="w-full p-3 rounded-lg border bg-background">
                                    <option>Hostel</option>
                                    <option>PG</option>
                                    <option>Flat</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Student Category</label>
                                <select name="gender" className="w-full p-3 rounded-lg border bg-background">
                                    <option>Boys</option>
                                    <option>Girls</option>
                                    <option>Co-ed</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Amenities Checklist */}
                    <div className="bg-card border p-6 rounded-2xl shadow-sm space-y-6">
                        <h2 className="text-lg font-bold border-b pb-2 flex items-center gap-2">
                            <ClipboardCheck className="h-5 w-5 text-muted-foreground" /> Room & Building Amenities
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {['AC', 'Cooler', 'Attached Washroom', 'Balcony', 'Bed & Mattress', 'Study Table', 'Wardrobe', 'Geyser', 'Power Backup', 'Wi-Fi', 'RO Water', 'Lift', 'Laundry', 'Mess/Food', 'CCTV', 'Biometric', 'Gym', 'Library', 'Fridge'].map(item => (
                                <label key={item} className="flex items-center gap-2 p-3 border rounded-lg hover:bg-accent cursor-pointer">
                                    <input type="checkbox" name="amenities" value={item} className="h-4 w-4 accent-primary" />
                                    <span className="text-sm font-medium">{item}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Section 3: Commercials */}
                    <div className="bg-card border p-6 rounded-2xl shadow-sm space-y-6">
                        <h2 className="text-lg font-bold border-b pb-2 flex items-center gap-2">
                            <Banknote className="h-5 w-5 text-muted-foreground" /> Pricing & Rules
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Monthly Rent (Single)</label>
                                <input name="rentSingle" type="number" placeholder="₹" className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Monthly Rent (Double)</label>
                                <input name="rentDouble" type="number" placeholder="₹" className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Security Deposit</label>
                                <input name="deposit" type="number" placeholder="₹" className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Electricy Charges</label>
                                <input name="electricity" type="text" placeholder="e.g. ₹12/unit or Included" className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Last Entry Time (Curfew)</label>
                                <input name="curfew" type="time" className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Distances (Auto-Calculated) */}
                    <div className="bg-card border p-6 rounded-2xl shadow-sm space-y-6">
                        <h2 className="text-lg font-bold border-b pb-2 flex items-center gap-2">
                            <Ruler className="h-5 w-5 text-muted-foreground" /> Distances (All Coachings)
                        </h2>

                        <button
                            type="button"
                            onClick={detectLocation}
                            disabled={gettingLocation}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl font-bold text-sm w-full md:w-auto flex items-center justify-center gap-2 transition-all active:scale-95"
                        >
                            {gettingLocation ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                            {gettingLocation ? 'Acquiring GPS...' : '📍 Tap to Auto-Calculate All Distances'}
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {Object.entries(LANDMARKS).map(([key, landmark]) => (
                                <div key={key} className="space-y-1">
                                    <label className="text-xs font-semibold text-muted-foreground truncate block" title={landmark.name}>
                                        {landmark.name}
                                    </label>
                                    <input
                                        type="text"
                                        value={distances[key] || ''}
                                        readOnly
                                        placeholder="-"
                                        className="w-full p-2 text-sm rounded-lg border bg-gray-50 text-foreground font-medium"
                                    />
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                            * Auto-calculated straight-line distances from your current location.
                        </p>
                    </div>

                    {/* Section 5: Property Photos (ImgBB) */}
                    <div className="bg-card border p-6 rounded-2xl shadow-sm space-y-6">
                        <h2 className="text-lg font-bold border-b pb-2 flex items-center gap-2">
                            <Camera className="h-5 w-5 text-muted-foreground" /> Property Photos
                        </h2>

                        <div className="space-y-4">
                            <div className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer relative">
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div className="flex flex-col items-center gap-2 pointer-events-none">
                                    <CloudUpload className="h-10 w-10 text-primary" />
                                    <p className="font-semibold text-primary">Tap to Upload Photos</p>
                                    <p className="text-xs text-muted-foreground">Supports JPG, PNG (Max 32MB)</p>
                                </div>
                            </div>

                            {uploading && (
                                <div className="flex items-center gap-2 text-sm text-primary animate-pulse">
                                    <Loader2 className="h-4 w-4 animate-spin" /> Uploading images to ImgBB...
                                </div>
                            )}

                            {imageUrls.length > 0 && (
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                    {imageUrls.map((url, idx) => (
                                        <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border">
                                            <img src={url} alt="Uploaded" className="object-cover w-full h-full" />
                                            <input type="hidden" name="images[]" value={url} />
                                        </div>
                                    ))}
                                </div>
                            )}
                            {imageUrls.length > 0 && (
                                <p className="text-xs text-green-600 font-medium">✓ {imageUrls.length} images uploaded successfully</p>
                            )}
                        </div>
                    </div>

                    <div className="pt-4 pb-20">
                        <button type="submit" disabled={uploading || submitting} className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2">
                            {submitting && <Loader2 className="h-5 w-5 animate-spin" />}
                            {uploading ? 'Wait for Uploads...' : submitting ? 'Saving Verification...' : 'Submit Verified Data'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
