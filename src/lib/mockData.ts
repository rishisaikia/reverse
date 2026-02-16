
export interface Property {
    id: string;
    title: string;
    description: string;
    property_type: string;
    bhk: number;
    bathrooms: number;
    area_sqft: number;
    plot_area_sqft?: number;
    age_years: number;
    furnishing: string;
    parking: number;
    floor: string;
    facing: string;
    address: {
        line1: string;
        line2: string;
        city: string;
        state: string;
        pincode: string;
        latitude: number;
        longitude: number;
    };
    amenities: string[];
    nearby: {
        schools?: string[];
        hospitals?: string[];
        malls?: string[];
        offices?: string[];
        metro?: string[];
        shopping?: string[];
        parks?: string[];
        restaurants?: string[];
    };
    images: string[];
    auction: {
        starting_price: number;
        reserve_price: number;
        current_price: number;
        start_date: string;
        end_date: string;
        live_finale_date: string;
        daily_decline_rate: number;
        finale_decline_amount: number;
        finale_interval_minutes: number;
        status: 'scheduled' | 'active' | 'live_finale' | 'sold' | 'expired';
        participants_count: number;
        days_remaining: number;
        time_to_next_drop?: string;
    };
    verification: {
        status: 'verified' | 'pending';
        verified_date: string;
        documents: string[];
        title_clear: boolean;
        inspection_report: string;
    };
    seller: {
        name: string;
        reason: string;
    };
}

export const properties: Property[] = [
    {
        id: "PROP001",
        title: "4BHK Luxury Villa with Private Garden",
        description: "Spacious independent villa in gated community. Modern architecture with premium finishes. Close to International Tech Park.",
        property_type: "Villa",
        bhk: 4,
        bathrooms: 5,
        area_sqft: 3200,
        plot_area_sqft: 2400,
        age_years: 3,
        furnishing: "Semi-Furnished",
        parking: 2,
        floor: "Ground + First Floor",
        facing: "East",
        address: {
            line1: "Plot 42, Green Valley Enclave",
            line2: "EPIP Zone, Whitefield",
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560066",
            latitude: 12.9899,
            longitude: 77.7230
        },
        amenities: ["Swimming Pool", "Clubhouse", "Gym", "Children's Play Area", "24x7 Security", "Power Backup", "Rainwater Harvesting"],
        nearby: {
            schools: ["DPS Whitefield - 2km", "TISB - 3km"],
            hospitals: ["Columbia Asia - 1.5km", "Manipal Hospital - 4km"],
            malls: ["Phoenix Marketcity - 5km", "VR Bengaluru - 6km"],
            offices: ["ITPB - 2km", "Manyata Tech Park - 8km"]
        },
        images: [
            "/images/prop001/1.jpg",
            "/images/prop001/2.jpg",
            "/images/prop001/3.jpg",
        ],
        auction: {
            starting_price: 28500000,
            reserve_price: 24000000,
            current_price: 26800000,
            start_date: "2026-02-10T00:00:00Z",
            end_date: "2026-02-24T00:00:00Z",
            live_finale_date: "2026-02-24T18:00:00Z",
            daily_decline_rate: 0.5,
            finale_decline_amount: 100000,
            finale_interval_minutes: 20,
            status: "active",
            participants_count: 7,
            days_remaining: 8
        },
        verification: {
            status: "verified",
            verified_date: "2026-02-08",
            documents: ["sale_deed.pdf", "encumbrance_certificate.pdf", "property_tax_receipt.pdf", "khata_certificate.pdf", "building_plan_approval.pdf"],
            title_clear: true,
            inspection_report: "inspection_summary.pdf"
        },
        seller: {
            name: "Rajesh Kumar",
            reason: "Relocating to Dubai"
        }
    },
    {
        id: "PROP002",
        title: "3BHK Premium Apartment with City View",
        description: "Spacious apartment on 12th floor with stunning city views. Premium gated community with world-class amenities.",
        property_type: "Apartment",
        bhk: 3,
        bathrooms: 3,
        area_sqft: 1850,
        age_years: 5,
        furnishing: "Fully Furnished",
        parking: 2,
        floor: "12th of 15",
        facing: "North-East",
        address: {
            line1: "Flat 1202, Prestige Skyline Towers",
            line2: "80 Feet Road, Koramangala 4th Block",
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560034",
            latitude: 12.9352,
            longitude: 77.6245
        },
        amenities: ["Swimming Pool", "Gym", "Indoor Games", "Landscaped Gardens", "Intercom", "Jogging Track", "Visitor Parking"],
        nearby: {
            schools: ["Inventure Academy - 1km", "Nitte School - 2km"],
            hospitals: ["St Johns Hospital - 3km", "Manipal Hospital - 2km"],
            malls: ["Forum Mall - 1km", "Garuda Mall - 2.5km"],
            metro: ["Koramangala Metro - 1.5km"]
        },
        images: [
            "/images/prop002/1.jpg",
            "/images/prop002/2.jpg",
        ],
        auction: {
            starting_price: 18500000,
            reserve_price: 15500000,
            current_price: 17200000,
            start_date: "2026-02-12T00:00:00Z",
            end_date: "2026-02-26T00:00:00Z",
            live_finale_date: "2026-02-26T19:00:00Z",
            daily_decline_rate: 0.6,
            finale_decline_amount: 75000,
            finale_interval_minutes: 15,
            status: "active",
            participants_count: 12,
            days_remaining: 10
        },
        verification: {
            status: "verified",
            verified_date: "2026-02-10",
            documents: ["sale_deed.pdf", "encumbrance_certificate.pdf", "society_noc.pdf", "property_tax_receipt.pdf"],
            title_clear: true,
            inspection_report: "inspection_summary.pdf"
        },
        seller: {
            name: "Priya Sharma",
            reason: "Upgrading to larger home"
        }
    },
    {
        id: "PROP003",
        title: "2BHK Independent House with Terrace Garden",
        description: "Charming independent house in sought-after Jayanagar locality. Perfect for small families. Well-maintained with modern amenities.",
        property_type: "Independent House",
        bhk: 2,
        bathrooms: 2,
        area_sqft: 1200,
        plot_area_sqft: 1800,
        age_years: 15,
        furnishing: "Unfurnished",
        parking: 1,
        floor: "Ground Floor + Terrace",
        facing: "South",
        address: {
            line1: "123, 5th Cross, 8th Main",
            line2: "Jayanagar 4th Block",
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560011",
            latitude: 12.9250,
            longitude: 77.5937
        },
        amenities: ["Terrace Garden", "Borewell", "Rainwater Harvesting", "Solar Water Heater"],
        nearby: {
            schools: ["National Public School - 1km", "Vidyashilp Academy - 2km"],
            hospitals: ["Jayadeva Hospital - 1.5km", "Apollo Hospital - 3km"],
            shopping: ["Jayanagar Shopping Complex - 0.5km", "Metro Cash & Carry - 2km"],
            parks: ["Jayanagar 4th Block Park - 0.3km"]
        },
        images: [
            "/images/prop003/1.jpg",
        ],
        auction: {
            starting_price: 12500000,
            reserve_price: 10500000,
            current_price: 10800000,
            start_date: "2026-02-08T00:00:00Z",
            end_date: "2026-02-22T00:00:00Z",
            live_finale_date: "2026-02-22T17:00:00Z",
            daily_decline_rate: 0.7,
            finale_decline_amount: 50000,
            finale_interval_minutes: 30,
            status: "live_finale",
            participants_count: 5,
            time_to_next_drop: "00:18:23",
            days_remaining: 0
        },
        verification: {
            status: "verified",
            verified_date: "2026-02-06",
            documents: ["sale_deed.pdf", "encumbrance_certificate.pdf", "khata_certificate.pdf"],
            title_clear: true,
            inspection_report: "inspection_summary.pdf"
        },
        seller: {
            name: "Venkatesh Rao",
            reason: "Estate settlement"
        }
    },
    {
        id: "PROP004",
        title: "4BHK Luxury Penthouse with Terrace",
        description: "Ultra-luxury penthouse with 360° views. Private terrace, modern interiors, in the heart of Indiranagar.",
        property_type: "Penthouse",
        bhk: 4,
        bathrooms: 4,
        area_sqft: 3500,
        plot_area_sqft: 1500, // assuming terrace as plot equivalent for data consistency or separate field
        age_years: 2,
        furnishing: "Fully Furnished",
        parking: 3,
        floor: "15th Floor (Top)",
        facing: "North-West",
        address: {
            line1: "Penthouse 1501, The Summit Residences",
            line2: "100 Feet Road, Indiranagar",
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560038",
            latitude: 12.9716,
            longitude: 77.6412
        },
        amenities: ["Private Elevator", "Infinity Pool", "Home Theater", "Smart Home", "Jacuzzi", "BBQ Area", "Wine Cellar"],
        nearby: {
            restaurants: ["Toit - 0.5km", "The Fatty Bao - 1km", "Social - 0.8km"],
            malls: ["CMH Road Shopping - 1km", "Nexus Mall - 2km"],
            metro: ["Indiranagar Metro - 1km"]
        },
        images: ["/images/prop004/1.jpg"],
        auction: {
            starting_price: 45000000,
            reserve_price: 38000000,
            current_price: 42000000,
            start_date: "2026-02-14T00:00:00Z",
            end_date: "2026-02-28T00:00:00Z",
            live_finale_date: "2026-02-28T20:00:00Z",
            daily_decline_rate: 0.4,
            finale_decline_amount: 150000,
            finale_interval_minutes: 25,
            status: "active",
            participants_count: 4,
            days_remaining: 12
        },
        verification: {
            status: "verified",
            verified_date: "2026-02-12",
            documents: ["sale_deed.pdf", "encumbrance_certificate.pdf", "society_noc.pdf"],
            title_clear: true,
            inspection_report: "inspection_summary.pdf"
        },
        seller: {
            name: "Ananya Reddy",
            reason: "Moving abroad"
        }
    },
    {
        id: "PROP005",
        title: "3BHK Villa with Private Pool",
        description: "Contemporary villa in gated community. Close to tech parks. Perfect for IT professionals.",
        property_type: "Villa",
        bhk: 3,
        bathrooms: 3,
        area_sqft: 2200,
        plot_area_sqft: 1600,
        age_years: 4,
        furnishing: "Semi-Furnished",
        parking: 2,
        floor: "Ground + First Floor",
        facing: "West",
        address: {
            line1: "Villa 89, Brigade Orchards",
            line2: "Sarjapur Road",
            city: "Bangalore",
            state: "Karnataka",
            pincode: "562125",
            latitude: 12.8698,
            longitude: 77.7498
        },
        amenities: ["Private Pool", "Clubhouse", "Tennis Court", "Indoor Games", "24x7 Security"],
        nearby: {
            offices: ["RMZ Ecospace - 5km", "Eco World - 6km"],
            schools: ["Oakridge International - 3km", "DPS Sarjapur - 4km"],
            hospitals: ["Columbia Asia - 4km"]
        },
        images: ["/images/prop005/1.jpg"],
        auction: {
            starting_price: 22000000,
            reserve_price: 18500000,
            current_price: 20500000,
            start_date: "2026-02-11T00:00:00Z",
            end_date: "2026-02-25T00:00:00Z",
            live_finale_date: "2026-02-25T18:00:00Z",
            daily_decline_rate: 0.5,
            finale_decline_amount: 80000,
            finale_interval_minutes: 20,
            status: "active",
            participants_count: 9,
            days_remaining: 9
        },
        verification: {
            status: "verified",
            verified_date: "2026-02-09",
            documents: ["sale_deed.pdf", "encumbrance_certificate.pdf", "khata_certificate.pdf"],
            title_clear: true,
            inspection_report: "inspection_summary.pdf"
        },
        seller: {
            name: "Aditya Menon",
            reason: "Job relocation"
        }
    }
];

export const users = {
    buyers: [
        {
            id: "BUYER001",
            name: "Arjun Patel",
            location: "Bangalore",
            watchlist: ["PROP001", "PROP005"]
        }
    ],
    sellers: [
        {
            id: "SELLER001",
            name: "Rajesh Kumar",
            properties: ["PROP001"]
        }
    ]
};
