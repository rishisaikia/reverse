
"use client";

import { Navbar } from "@/components/Navbar";
import { users, properties } from "@/lib/mockData";
import { PropertyCard } from "@/components/PropertyCard";
import { Plus, BarChart3, Eye, Users } from "lucide-react";

export default function SellerDashboard() {
    const seller = users.sellers[0];
    const myProperties = properties.filter(p => seller.properties.includes(p.id));

    return (
        <main className="min-h-screen bg-background text-foreground pb-20">
            <Navbar />

            <div className="container mx-auto px-4 pt-24">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Seller Dashboard</h1>
                        <p className="text-muted-foreground">Manage your listings and monitor auctions.</p>
                    </div>
                    <button className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
                        <Plus className="h-4 w-4" />
                        New Listing
                    </button>
                </div>

                {/* Analytics Overview (Mock) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-full bg-blue-500/10 text-blue-500">
                                <Eye className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Total Views</p>
                                <h3 className="text-2xl font-bold">1,245</h3>
                                <p className="text-xs text-green-500">↑ 12% this week</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-full bg-purple-500/10 text-purple-500">
                                <Users className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Active Participants</p>
                                <h3 className="text-2xl font-bold">7</h3>
                                <p className="text-xs text-green-500">Across all listings</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-full bg-amber-500/10 text-amber-500">
                                <BarChart3 className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Avg. Price Drop</p>
                                <h3 className="text-2xl font-bold">4.2%</h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* My Properties */}
                <div className="mb-12">
                    <h2 className="text-2xl font-semibold mb-6">Your Listings</h2>
                    {myProperties.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {myProperties.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
                            You have no active listings.
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
