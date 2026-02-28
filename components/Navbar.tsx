import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-navy text-white shadow-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <Image src="/lgoweb.png" alt="Banua Realty Logo" width={40} height={40} className="object-contain" />
                    <span className="font-bold text-xl tracking-tight">
                        Banua <span className="text-blue-400">Realty</span>
                    </span>
                </Link>
                <nav className="hidden md:flex items-center gap-6">
                    <Link href="/" className="hover:text-blue-300 transition-colors">Home</Link>
                    <Link href="/listing" className="hover:text-blue-300 transition-colors">Semua Properti</Link>
                    <Link
                        href="/pasang"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
                    >
                        Pasang Properti
                    </Link>
                </nav>
            </div>
        </header>
    );
}
