import React from "react";

const Terms = () => {
    return (
        <div className="min-h-screen bg-white py-20 px-5">
            <div className="mx-auto max-w-4xl">
                <h1 className="mb-2 text-4xl font-bold text-slate-900">Terms and Conditions</h1>
                <p className="mb-10 text-slate-500">Last updated: January 2026</p>

                <div className="space-y-8 text-slate-700 leading-relaxed">
                    <section>
                        <h2 className="mb-3 text-2xl font-bold text-slate-900">1. Agreement to Terms</h2>
                        <p>
                            By accessing our website <strong>TripSoul</strong> at tripsoul.org, you agree to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-2xl font-bold text-slate-900">2. Use License</h2>
                        <p>
                            Permission is granted to temporarily download one copy of the materials (information or software) on TripSoul's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                        </p>
                        <ul className="list-disc pl-6 mt-2 space-y-1">
                            <li>Modify or copy the materials;</li>
                            <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                            <li>Attempt to decompile or reverse engineer any software contained on TripSoul's website;</li>
                            <li>Remove any copyright or other proprietary notations from the materials; or</li>
                            <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="mb-3 text-2xl font-bold text-slate-900">3. Booking & Payments</h2>
                        <p>
                            TripSoul acts as an intermediary between you and travel service providers. A booking is not confirmed until full payment is received and a confirmation email is sent. Prices are subject to change without notice until booked.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-2xl font-bold text-slate-900">4. Cancellation & Refunds</h2>
                        <p>
                            Cancellation policies vary by service provider (airline, hotel, etc.). Please review the specific cancellation terms during the booking process. TripSoul service fees are generally non-refundable.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-2xl font-bold text-slate-900">5. Affiliate Disclosure</h2>
                        <p>
                            TripSoul participates in various affiliate marketing programs, which means we may get paid commissions on editorially chosen products purchased through our links to retailer sites. This comes at no extra cost to you.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-2xl font-bold text-slate-900">6. Limitations</h2>
                        <p>
                            In no event shall TripSoul or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on TripSoul's website.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-2xl font-bold text-slate-900">7. Governing Law</h2>
                        <p>
                            These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Terms;
