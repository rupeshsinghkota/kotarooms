import { RefreshCcw } from 'lucide-react';

export default function RefundPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="flex items-center gap-3 mb-8">
                    <RefreshCcw className="h-8 w-8 text-primary" />
                    <h1 className="text-4xl font-bold">Refund & Cancellation Policy</h1>
                </div>

                <p className="text-muted-foreground mb-8">Last Updated: December 25, 2024</p>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                    <section className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
                        <h2 className="text-2xl font-semibold mb-4">Important Notice</h2>
                        <p className="text-lg">
                            <strong>KotaRooms is a FREE listing platform.</strong> We do not process any payments or collect any fees from students for using our services. All financial transactions occur directly between students and property owners.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">1. No Platform Fees for Students</h2>
                        <p>
                            Students can use KotaRooms completely free of charge. We do not charge:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Brokerage fees</li>
                            <li>Service charges</li>
                            <li>Commission on bookings</li>
                            <li>Registration fees</li>
                            <li>Membership fees</li>
                        </ul>
                        <p className="mt-3">
                            Therefore, there are no refunds applicable to students using our platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">2. Property Owner Listing Fees</h2>
                        <p>
                            Property owners may be charged listing fees under certain plans. Details regarding:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Listing plan pricing</li>
                            <li>Refund eligibility for listing fees</li>
                            <li>Cancellation terms for premium plans</li>
                        </ul>
                        <p className="mt-3">
                            are communicated separately to property owners at the time of listing.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3. Security Deposits & Rent Payments</h2>
                        <p>
                            All security deposits, advance rent, and monthly rent payments are made <strong>directly to property owners</strong>. KotaRooms is not involved in these transactions.
                        </p>
                        <p className="mt-3">
                            <strong>Refund disputes</strong> regarding security deposits, advance payments, or rent must be resolved directly between the student and the property owner as per their rental agreement.
                        </p>
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6 mt-4">
                            <h3 className="font-semibold mb-2">⚠️ Important:</h3>
                            <p className="text-sm">
                                We strongly recommend students to:
                            </p>
                            <ul className="text-sm list-disc pl-6 space-y-1 mt-2">
                                <li>Get a written rental agreement</li>
                                <li>Clearly understand refund terms for security deposits</li>
                                <li>Request receipts for all payments</li>
                                <li>Inspect the property before making any payment</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">4. Booking Cancellations</h2>
                        <p>
                            If you have made a booking or payment commitment to a property owner and wish to cancel:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Contact the property owner directly to discuss cancellation</li>
                            <li>Refer to your rental agreement for cancellation clauses</li>
                            <li>KotaRooms cannot enforce refunds on your behalf</li>
                        </ul>
                        <p className="mt-3">
                            We recommend communicating cancellations in writing (WhatsApp/Email) for record-keeping.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">5. Platform Liability</h2>
                        <p>
                            KotaRooms acts solely as a listing intermediary and is not liable for:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Refund of security deposits or rent paid to property owners</li>
                            <li>Disputes arising from rental agreements</li>
                            <li>Property conditions or misrepresentation by owners</li>
                            <li>Financial losses due to booking cancellations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">6. Dispute Resolution Support</h2>
                        <p>
                            While we cannot enforce refunds, KotaRooms offers:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Mediation support between students and property owners</li>
                            <li>Guidance on resolving disputes amicably</li>
                            <li>Removal of listings found to be fraudulent or non-compliant</li>
                        </ul>
                        <p className="mt-3">
                            Contact us at <strong>+91 80004 21913</strong> or <strong>support@kotarooms.in</strong> if you need assistance.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">7. Best Practices</h2>
                        <p>To protect yourself:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Always visit the property before making payments</li>
                            <li>Verify property ownership documents if possible</li>
                            <li>Make payments only after a written agreement</li>
                            <li>Keep copies of all receipts and agreements</li>
                            <li>Report suspicious listings to KotaRooms immediately</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">8. Contact for Help</h2>
                        <p>If you have questions about this policy or need support:</p>
                        <ul className="list-none space-y-2 mt-3">
                            <li><strong>Phone/WhatsApp:</strong> +91 80004 21913</li>
                            <li><strong>Email:</strong> support@kotarooms.in</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
}
