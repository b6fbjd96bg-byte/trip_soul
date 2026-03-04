import React from "react";

/**
 * Base Skeleton Component
 * A pulsating gray block that matches dimensions.
 */
export const Skeleton = ({ className }) => (
    <div className={`animate-pulse bg-gray-200 rounded-md ${className}`} />
);

/**
 * Skeleton Card for Package Section
 * Matches the layout of the Trip Card.
 */
export const SkeletonCard = () => {
    return (
        <div className="relative min-w-[320px] max-w-[320px] flex-shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            {/* Image Placeholder */}
            <Skeleton className="h-[250px] w-full rounded-none" />

            {/* Content Placeholder */}
            <div className="p-4">
                {/* Title */}
                <Skeleton className="mb-2 h-6 w-3/4" />
                {/* Subtitle/Location */}
                <Skeleton className="mb-4 h-4 w-1/2" />

                {/* Rating and Duration */}
                <div className="mb-2 flex items-center justify-between">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-20" />
                </div>

                {/* Price and Button */}
                <div className="mt-3 flex items-center justify-between">
                    <Skeleton className="h-7 w-24" />
                    <Skeleton className="h-9 w-20 rounded-full" />
                </div>
            </div>
        </div>
    );
};

/**
 * Skeleton for Destination Strip
 * Circular placeholder for destination icons.
 */
export const SkeletonDestination = () => {
    return (
        <div className="flex min-w-[70px] flex-col items-center gap-3">
            <Skeleton className="h-[60px] w-[60px] rounded-full" />
            <Skeleton className="h-3 w-12" />
        </div>
    );
};

/**
 * Skeleton for Trip Details Page
 * Matches the Hero + Tab + Content layout.
 */
export const SkeletonTripDetails = () => {
    return (
        <div className="min-h-screen bg-[#f8f9fa]">
            {/* Hero Skeleton (Desktop & Mobile) */}
            <div className="relative h-[50vh] w-full bg-gray-200 animate-pulse md:h-[65vh]">
                <div className="absolute bottom-10 left-5 md:left-20">
                    <Skeleton className="h-10 w-2/3 md:w-[500px] mb-4 bg-gray-300" />
                    <Skeleton className="h-6 w-1/2 md:w-[300px] bg-gray-300" />
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-5 py-8">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">

                    {/* Main Content Area */}
                    <div>
                        {/* Tabs */}
                        <div className="mb-6 flex gap-4 overflow-x-auto pb-2">
                            {[1, 2, 3, 4].map((i) => (
                                <Skeleton key={i} className="h-10 w-24 rounded-full" />
                            ))}
                        </div>

                        {/* Content Text Blocks */}
                        <div className="space-y-4">
                            <Skeleton className="h-6 w-1/3 mb-2" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                            <Skeleton className="h-4 w-full" />
                        </div>

                        {/* Itinerary Blocks */}
                        <div className="mt-8 space-y-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex gap-4">
                                    <Skeleton className="h-12 w-12 rounded-full flex-shrink-0" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-5 w-1/3" />
                                        <Skeleton className="h-4 w-full" />
                                        <Skeleton className="h-4 w-2/3" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar Booking Card */}
                    <div className="hidden lg:block">
                        <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-6 shadow-xl">
                            <div className="flex justify-between items-center mb-6">
                                <Skeleton className="h-8 w-32" />
                                <Skeleton className="h-6 w-20" />
                            </div>
                            <Skeleton className="h-12 w-full rounded-xl mb-4" />
                            <Skeleton className="h-4 w-full mb-2" />
                            <Skeleton className="h-4 w-2/3 mb-6" />
                            <Skeleton className="h-12 w-full rounded-full" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
