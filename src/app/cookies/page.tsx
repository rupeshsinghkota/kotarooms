import { Cookie } from 'lucide-react';

export default function CookiesPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="flex items-center gap-3 mb-8">
                    <Cookie className="h-8 w-8 text-primary" />
                    <h1 className="text-4xl font-bold">Cookie Policy</h1>
                </div>

                <p className="text-muted-foreground mb-8">Last Updated: December 25, 2024</p>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">1. What Are Cookies?</h2>
                        <p>
                            Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">2. How KotaRooms Uses Cookies</h2>
                        <p>
                            We use cookies to enhance your browsing experience, understand how you use our website, and improve our services. The cookies we use fall into the following categories:
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-semibold mb-3">2.1 Essential Cookies</h3>
                        <p>
                            These cookies are necessary for the website to function properly. They enable core functionality such as:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Security and authentication</li>
                            <li>Session management</li>
                            <li>Load balancing</li>
                        </ul>
                        <p className="mt-3">
                            <strong>These cookies cannot be disabled</strong> as they are essential for the website to work.
                        </p>

                        <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Performance Cookies</h3>
                        <p>
                            These cookies help us understand how visitors interact with our website by collecting anonymous information about:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Pages visited</li>
                            <li>Time spent on pages</li>
                            <li>Navigation paths</li>
                            <li>Error messages encountered</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-6">2.3 Functional Cookies</h3>
                        <p>
                            These cookies remember your preferences and choices to provide a more personalized experience:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Language preferences</li>
                            <li>Region or location</li>
                            <li>Search filters you've applied</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-6">2.4 Advertising Cookies</h3>
                        <p>
                            We may use advertising cookies to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Show relevant ads based on your interests</li>
                            <li>Measure ad campaign effectiveness</li>
                            <li>Prevent showing the same ad too many times</li>
                        </ul>
                        <p className="mt-3">
                            These cookies may be set by our advertising partners (e.g., Google Ads, Facebook Pixel).
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3. Third-Party Cookies</h2>
                        <p>
                            Some cookies on our website are set by third-party services we use:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Google Analytics:</strong> Helps us understand user behavior</li>
                            <li><strong>Google Ads:</strong> For advertising and remarketing</li>
                            <li><strong>Facebook Pixel:</strong> For social media advertising</li>
                        </ul>
                        <p className="mt-3">
                            These third parties have their own privacy policies governing how they use your information.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">4. Managing Cookies</h2>
                        <p>
                            You have the right to decide whether to accept or reject cookies. You can control cookies through:
                        </p>

                        <h3 className="text-xl font-semibold mb-3 mt-4">4.1 Browser Settings</h3>
                        <p>Most web browsers allow you to control cookies through their settings. You can:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Block all cookies</li>
                            <li>Accept cookies from specific websites only</li>
                            <li>Delete cookies when you close your browser</li>
                        </ul>
                        <p className="mt-3 text-sm text-muted-foreground">
                            Note: Blocking cookies may affect your ability to use certain features of our website.
                        </p>

                        <h3 className="text-xl font-semibold mb-3 mt-6">4.2 Opt-Out Links</h3>
                        <p>You can opt out of targeted advertising cookies through:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Ads Settings</a></li>
                            <li><a href="https://www.facebook.com/ads/settings" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Facebook Ad Preferences</a></li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">5. Cookie Duration</h2>
                        <p>Cookies on our website may be:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Session Cookies:</strong> Temporary cookies that expire when you close your browser</li>
                            <li><strong>Persistent Cookies:</strong> Remain on your device for a set period (typically 30 days to 2 years)</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">6. Updates to This Policy</h2>
                        <p>
                            We may update this Cookie Policy from time to time to reflect changes in our practices or for legal reasons. Please check this page periodically for updates.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">7. Contact Us</h2>
                        <p>If you have questions about our use of cookies:</p>
                        <ul className="list-none space-y-2 mt-3">
                            <li><strong>Phone:</strong> +91 80004 21913</li>
                            <li><strong>Email:</strong> support@kotarooms.in</li>
                        </ul>
                    </section>

                    <section className="bg-accent/30 rounded-xl p-6">
                        <h3 className="font-semibold mb-2">💡 Quick Summary</h3>
                        <p className="text-sm">
                            We use cookies to improve your experience, understand site usage, and show relevant ads. You can control cookies through your browser settings. Essential cookies cannot be disabled as they're necessary for the site to function.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
