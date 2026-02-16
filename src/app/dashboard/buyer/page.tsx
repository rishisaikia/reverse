
"use client";

import { Navbar } from "@/components/Navbar";
import { users, properties } from "@/lib/mockData";
import { PropertyCard } from "@/components/PropertyCard";
import { Clock, Wallet, AlertCircle } from "lucide-react";

export default function BuyerDashboard() {
    const buyer = users.buyers[0];

    // Mock data mapping
    const activeAuctions = properties.filter(p => buyer.watchlist.includes(p.id) && (p.auction.status === 'active' || p.auction.status === 'live_finale'));
    const watchlist = properties.filter(p => buyer.watchlist.includes(p.id) && !activeAuctions.includes(p));

    return (
        <main className="min-h-screen bg-background text-foreground pb-20">
            <Navbar />

            <div className="container mx-auto px-4 pt-24">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Welcome back, {buyer.name}</h1>
                    <p className="text-muted-foreground">Manage your bids and potential winnings.</p>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-full bg-primary/10 text-primary">
                                <Clock className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Active Bids</p>
                                <h3 className="text-2xl font-bold">{activeAuctions.length}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-full bg-green-500/10 text-green-500">
                                <Wallet className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Total EMD Paid</p>
                                <h3 className="text-2xl font-bold">₹{activeAuctions.length * 2} Lakhs</h3>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-full bg-orange-500/10 text-orange-400">
                                <AlertCircle className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Action Required</p>
                                <h3 className="text-2xl font-bold">0</h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Active Auctions */}
                <div className="mb-12">
                    <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                        Active Participations
                    </h2>
                    {activeAuctions.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {activeAuctions.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
                            You are not participating in any active auctions.
                        </div>
                    )}
                </div>

                {/* Watchlist */}
                <div>
                    <h2 className="text-2xl font-semibold mb-6">Your Watchlist</h2>
                    {watchlist.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {watchlist.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
                            Your watchlist is empty.
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
