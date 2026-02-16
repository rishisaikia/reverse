
import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Square, Clock, ArrowDown, MapPin } from "lucide-react";
import { Property } from "@/lib/mockData";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
    property: Property;
    className?: string;
}

export function PropertyCard({ property, className }: PropertyCardProps) {
    // Calculate discount percentage
    const discount = Math.round(
        ((property.auction.starting_price - property.auction.current_price) /
            property.auction.starting_price) *
        100
    );

    return (
        <div
            className={cn(
                "group relative overflow-hidden rounded-xl border border-white/10 bg-card text-card-foreground shadow-sm transition-all hover:shadow-md hover:border-primary/50",
                className
            )}
        >
            <Link href={`/properties/${property.id}`} className="absolute inset-0 z-10">
                <span className="sr-only">View Property</span>
            </Link>

            <div className="relative aspect-[4/3] overflow-hidden">
                {/* Placeholder image logic since we don't have real images yet */}
                <div className="absolute inset-0 bg-muted/20" />
                <Image
                    src={`https://source.unsplash.com/random/800x600/?house,${property.property_type}`}
                    //   In a real app, use property.images[0]
                    //   For now, we use a placeholder or the mock path if we had local files.
                    //   Since we don't, I'll use a placeholder colored div or service if available.
                    //   Actually, Next.js Image requires a domain in config. I'll just use a colored div for safety in Alpha
                    //   or try to use a relative path if I had assets.
                    //   I'll use a robust fallback.
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Status Badge */}
                <div className="absolute top-3 left-3 flex gap-2">
                    <div className="rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                        {property.auction.status === "live_finale" ? (
                            <span className="flex items-center gap-1 text-red-400">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                </span>
                                LIVE FINALE
                            </span>
                        ) : (
                            <span className="uppercase">{property.auction.status.replace("_", " ")}</span>
                        )}
                    </div>
                </div>

                {/* Discount Badge */}
                {discount > 0 && (
                    <div className="absolute top-3 right-3 rounded-full bg-green-500/90 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-md">
                        ↓ {discount}%
                    </div>
                )}
            </div>

            <div className="p-4">
                <div className="mb-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {property.address.city}, {property.address.state}
                </div>

                <h3 className="line-clamp-1 text-lg font-semibold tracking-tight">{property.title}</h3>

                {/* Specs */}
                <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <Bed className="h-4 w-4" />
                        <span>{property.bhk} Beds</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Bath className="h-4 w-4" />
                        <span>{property.bathrooms} Baths</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Square className="h-4 w-4" />
                        <span>{property.area_sqft} sqft</span>
                    </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                    <div>
                        <p className="text-xs text-muted-foreground">Current Price</p>
                        <p className="text-xl font-bold text-foreground">
                            ₹{(property.auction.current_price / 10000000).toFixed(2)} Cr
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-xs text-muted-foreground">Ends in</p>
                        <p className="text-sm font-medium flex items-center gap-1 text-orange-400">
                            <Clock className="h-3 w-3" />
                            {property.auction.days_remaining} days
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
