
import { properties } from "@/lib/mockData";
import { PropertyCard } from "./PropertyCard";

export function FeaturedAuctions() {
    const activeAuctions = properties.filter(p => p.auction.status === 'active' || p.auction.status === 'live_finale');

    return (
        <section className="container py-24 px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Featured Auctions</h2>
                    <p className="text-muted-foreground">
                        Exclusive properties with falling prices. Bid before they are gone.
                    </p>
                </div>
                <button className="hidden sm:block text-sm font-medium text-primary hover:underline">
                    View all auctions →
                </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {activeAuctions.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                ))}
            </div>
        </section>
    );
}
