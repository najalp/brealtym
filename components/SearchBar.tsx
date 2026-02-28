"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin } from "lucide-react";

export default function SearchBar() {
    const router = useRouter();
    const [city, setCity] = useState("all");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (city !== "all") {
            router.push(`/listing?city=${city}`);
        } else {
            router.push(`/listing`);
        }
    };

    return (
        <div className="bg-white p-3 md:p-4 rounded-xl shadow-lg border border-slate-100 max-w-4xl mx-auto -mt-8 relative z-20">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
                <div className="flex-grow flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                    <MapPin size={20} className="text-slate-400 mr-2" />
                    <select
                        className="w-full bg-transparent outline-none text-slate-700 font-medium cursor-pointer"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    >
                        <option value="all">Semua Kota</option>
                        <option value="Banjarmasin">Banjarmasin</option>
                        <option value="Banjarbaru">Banjarbaru</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                    <Search size={20} />
                    <span>Cari Properti</span>
                </button>
            </form>
        </div>
    );
}
