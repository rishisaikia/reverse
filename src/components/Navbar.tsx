
import Link from "next/link";
import { Search, User, Menu } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
                        Stich
                    </Link>
                    <div className="hidden md:block">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <input
                                type="search"
                                placeholder="Search properties..."
                                className="h-9 w-64 rounded-md border border-input bg-muted/50 px-3 pl-9 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
                        <Link href="#" className="hover:text-primary transition-colors">Buy</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Sell</Link>
                        <Link href="#" className="hover:text-primary transition-colors">How it Works</Link>
                    </nav>
                    <button className="hidden md:inline-flex h-9 items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-black shadow transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                        Sign In
                    </button>
                    <button className="md:hidden p-2 text-muted-foreground hover:text-primary">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </nav>
    );
}
