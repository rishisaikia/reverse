
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { properties } from "@/lib/mockData";
import { Navbar } from "@/components/Navbar";
import { CountdownTimer } from "@/components/CountdownTimer";
import { MapPin, Bed, Bath, Square, ChevronLeft, CheckCircle, ShieldCheck, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PropertyDetailsPage() {
    const params = useParams();
    // params.id might be an array or string depending on config, but usually string in app router
    const id = Array.isArray(params.id) ? params.id[0] : params.id;
    const property = properties.find((p) => p.id === id);

    const [hasParticipated, setHasParticipated] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    if (!property) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
                <div className="text-center">
                    <h1 className="text-4xl font-bold">404</h1>
                    <p className="mt-2 text-muted-foreground">Property not found</p>
                    <Link href="/" className="mt-4 inline-block text-primary hover:underline">
                        Go back home
                    </Link>
                </div>
            </div>
        );
    }

    const handleParticipate = () => {
        // Mock payment flow
        const confirmed = confirm(`Pay ₹2,00,000 EMD to participate in the auction for ${property.title}?`);
        if (confirmed) {
            setHasParticipated(true);
            alert("Payment Successful! You are now a participant.");
        }
    };

    const handleAcceptPrice = () => {
        if (!hasParticipated) {
            alert("You must pay the EMD to participate first.");
            return;
        }
        const confirmed = confirm(`Are you sure you want to buy this property for ₹${(property.auction.current_price / 10000000).toFixed(2)} Cr? This is a binding commitment.`);
        if (confirmed) {
            setShowConfetti(true);
            alert("Congratulations! You have won the auction! The seller has been notified.");
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground pb-20">
            <Navbar />

            <div className="container mx-auto px-4 pt-24">
                {/* Breadcrumb */}
                <Link href="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
                    <ChevronLeft className="h-4 w-4" />
                    Back to Auctions
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Column: Images */}
                    <div className="space-y-4">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-muted">
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900" />
                            <div className="absolute inset-0 flex items-center justify-center text-slate-700">
                                <span className="text-6xl font-bold opacity-20">{property.property_type}</span>
                            </div>
                            {/* In producution: <Image src={property.images[0]} fill className="object-cover" alt={property.title} /> */}

                            {property.verification.status === 'verified' && (
                                <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-green-500/90 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md shadow-sm">
                                    <ShieldCheck className="h-4 w-4" />
                                    VERIFIED PROPERTY
                                </div>
                            )}
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-muted/50">
                                    <div className="absolute inset-0 bg-slate-800/50" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Details & Auction Console */}
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{property.title}</h1>
                            <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{property.address.line1}, {property.address.city}</span>
                            </div>
                        </div>

                        {/* Key Specs */}
                        <div className="flex justify-between rounded-xl border border-border bg-card p-6 shadow-sm">
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 text-muted-foreground mb-1">
                                    <Bed className="h-5 w-5" />
                                    <span className="text-sm font-medium">Bedrooms</span>
                                </div>
                                <p className="text-xl font-bold">{property.bhk}</p>
                            </div>
                            <div className="w-px bg-border my-2" />
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 text-muted-foreground mb-1">
                                    <Bath className="h-5 w-5" />
                                    <span className="text-sm font-medium">Baths</span>
                                </div>
                                <p className="text-xl font-bold">{property.bathrooms}</p>
                            </div>
                            <div className="w-px bg-border my-2" />
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 text-muted-foreground mb-1">
                                    <Square className="h-5 w-5" />
                                    <span className="text-sm font-medium">Area</span>
                                </div>
                                <p className="text-xl font-bold">{property.area_sqft} <span className="text-xs font-normal text-muted-foreground">sqft</span></p>
                            </div>
                        </div>

                        {/* Auction Console */}
                        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8 shadow-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Clock className="h-24 w-24" />
                            </div>

                            <div className="relative z-10">
                                <div className="mb-6 flex items-end justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current Price</p>
                                        <p className="text-4xl font-extrabold text-foreground mt-1">
                                            ₹{(property.auction.current_price / 10000000).toFixed(2)} Cr
                                        </p>
                                        <p className="text-sm text-green-500 font-medium mt-1">
                                            ↓ ₹{((property.auction.starting_price - property.auction.current_price) / 100000).toFixed(0)} Lakhs saved
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-muted-foreground mb-1">Auction Ends In</p>
                                        <CountdownTimer targetDate={property.auction.end_date} className="gap-2 justify-end" />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {!hasParticipated ? (
                                        <button
                                            onClick={handleParticipate}
                                            className="w-full rounded-lg bg-foreground text-background py-4 font-bold text-lg hover:opacity-90 transition-opacity shadow-md"
                                        >
                                            Participate with ₹2L EMD
                                        </button>
                                    ) : (
                                        <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                            <div className="flex items-center gap-2 text-green-500 bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                                                <CheckCircle className="h-5 w-5" />
                                                <span className="font-medium">You are an active participant</span>
                                            </div>
                                            <button
                                                onClick={handleAcceptPrice}
                                                className="w-full rounded-lg bg-primary text-primary-foreground py-4 font-bold text-lg hover:bg-primary/90 transition-colors shadow-lg ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                            >
                                                Accept Price & Win Goal
                                            </button>
                                            <p className="text-xs text-center text-muted-foreground">
                                                Clicking this immediately secures the property at the current price.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4">About this property</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                {property.description}
                            </p>
                        </div>

                        {/* Amenities */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4">Amenities</h2>
                            <div className="flex flex-wrap gap-2">
                                {property.amenities.map(amenity => (
                                    <span key={amenity} className="px-3 py-1 rounded-full border border-border bg-secondary/50 text-sm">
                                        {amenity}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}
