import { fetchPropertyById } from '@/lib/api';
import { notFound } from 'next/navigation';
import { MapPin, Phone, MessageCircle, Check, ShieldCheck, Share2, Heart } from 'lucide-react';
import Link from 'next/link';
import BottomActionBar from '@/components/BottomActionBar';
import ImageGallery from '@/components/ImageGallery';
import ContactSection from '@/components/ContactSection';

export default async function RoomDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const property = await fetchPropertyById(id);

    if (!property) {
        notFound();
    }

    const whatsappLink = `https://wa.me/91${property.contactNumber}?text=${encodeURIComponent(`Hi, I saw your property "${property.title}" on KotaRooms. Is it available?`)}`;

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb / Back */}
            <div className="mb-6 flex items-center justify-between">
                <Link href="/search" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    &larr; Back to Search
                </Link>
                <div className="flex gap-2">
                    <button className="p-2 hover:bg-accent rounded-full text-muted-foreground"><Share2 className="h-4 w-4" /></button>
                    <button className="p-2 hover:bg-accent rounded-full text-muted-foreground"><Heart className="h-4 w-4" /></button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Images & Details */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Main Image Placeholder */}
                    {/* Main Image */}
                    {/* Main Image Gallery */}
                    <ImageGallery images={property.images} title={property.title} />

                    <div>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">{property.type}</span>
                            <span className="bg-secondary/10 text-secondary-foreground px-3 py-1 rounded-full text-sm font-semibold">{property.gender}</span>
                            {property.available ? (
                                <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                                    <Check className="h-3 w-3" /> Available
                                </span>
                            ) : (
                                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">Sold Out</span>
                            )}
                        </div>

                        <h1 className="text-3xl font-bold mb-2">
                            {property.title}
                            <span className="ml-3 text-lg font-normal text-muted-foreground bg-accent px-3 py-1 rounded-full align-middle">
                                Ref: KR-{property.id}
                            </span>
                        </h1>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{property.address}</span>
                        </div>
                    </div>

                    {/* Description / Highlights */}
                    <div className="p-6 bg-card border rounded-xl space-y-4">
                        <h2 className="text-xl font-semibold">About this property</h2>
                        <p className="text-muted-foreground">
                            Located in the heart of {property.area}, this property offers a comfortable and study-friendly environment for students.
                        </p>

                        <div className="pt-4 mt-4 border-t border-dashed">
                            <h3 className="text-sm font-bold uppercase tracking-wide text-muted-foreground mb-3">Nearby Institutes</h3>
                            <div className="space-y-2">
                                {property.nearbyCoachings.map((coaching, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-2 bg-accent/30 rounded-lg">
                                        <span className="font-medium text-sm">{coaching.name}</span>
                                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">{coaching.distance}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Amenities */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Amenities</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {property.features.map((feature) => (
                                <div key={feature} className="flex items-center gap-2 p-3 bg-accent/50 rounded-lg">
                                    <Check className="h-4 w-4 text-primary" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Owner Verification Badge */}
                    <div className="p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 rounded-xl flex items-center gap-4">
                        <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                            <ShieldCheck className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Verified Property Link</h3>
                            <p className="text-sm text-muted-foreground">This property has been physically verified by KotaRooms team.</p>
                        </div>
                    </div>

                </div>

                {/* Right Column: Sticky Contact Card */}
                <div className="lg:col-span-1">
                    <ContactSection
                        propertyTitle={property.title}
                        propertyId={property.id}
                        contactNumber={property.contactNumber}
                        price={property.price}
                        securityDeposit={property.securityDeposit || 0}
                    />
                </div>
            </div>

            {/* Mobile Bottom Action Bar */}
            <BottomActionBar
                price={property.price}
                contactNumber={property.contactNumber}
                propertyTitle={property.title}
                propertyId={property.id}
            />
        </div>
    );
}
