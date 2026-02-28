"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { Filter, X } from "lucide-react";

function ListingContent() {
    const searchParams = useSearchParams();
    const initCity = searchParams.get("city") || "all";

    const [city, setCity] = useState(initCity);
    const [type, setType] = useState("all");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [showMobileFilter, setShowMobileFilter] = useState(false);

    // Sync state with URL params on load
    useEffect(() => {
        if (initCity && initCity !== "all") {
            setCity(initCity);
        }
    }, [initCity]);

    const filteredProperties = properties.filter((p) => {
        if (city !== "all" && p.city !== city) return false;
        if (type !== "all" && p.type !== type) return false;

        if (minPrice && p.price < parseInt(minPrice)) return false;
        if (maxPrice && p.price > parseInt(maxPrice)) return false;

        return true;
    });

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-slate-50 pb-24 md:pb-12 pt-6">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-6">

                        {/* Mobile Filter Toggle */}
                        <div className="md:hidden flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                            <span className="font-semibold text-slate-800">
                                {filteredProperties.length} Properti Ditemukan
                            </span>
                            <button
                                onClick={() => setShowMobileFilter(true)}
                                className="flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg font-medium"
                            >
                                <Filter size={18} /> Filter
                            </button>
                        </div>

                        {/* Sidebar Filter */}
                        <aside className={`
              ${showMobileFilter ? 'fixed inset-0 z-50 bg-white p-4 overflow-y-auto' : 'hidden md:block'} 
              md:w-1/4 lg:w-1/5 shrink-0 bg-white md:p-5 md:rounded-xl md:shadow-sm md:border md:border-slate-200 md:h-fit md:sticky md:top-24
            `}>
                            <div className="flex justify-between items-center mb-6 md:mb-4">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Filter size={20} className="text-blue-600" /> Filter
                                </h2>
                                <button
                                    onClick={() => setShowMobileFilter(false)}
                                    className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-full"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Lokasi Kota</label>
                                    <select
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                        value={city}
                                        onChange={(e) => setCity(e.target.value)}
                                    >
                                        <option value="all">Semua Kota</option>
                                        <option value="Banjarmasin">Banjarmasin</option>
                                        <option value="Banjarbaru">Banjarbaru</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Tipe Transaksi</label>
                                    <select
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                        value={type}
                                        onChange={(e) => setType(e.target.value)}
                                    >
                                        <option value="all">Semua Tipe</option>
                                        <option value="jual">Dijual</option>
                                        <option value="sewa">Disewakan</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Harga Minimum (Rp)</label>
                                    <input
                                        type="number"
                                        placeholder="Contoh: 100000000"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Harga Maksimum (Rp)</label>
                                    <input
                                        type="number"
                                        placeholder="Contoh: 1000000000"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                    />
                                </div>

                                <button
                                    onClick={() => {
                                        setCity("all");
                                        setType("all");
                                        setMinPrice("");
                                        setMaxPrice("");
                                    }}
                                    className="w-full text-blue-600 font-medium py-2 mt-4 hover:underline"
                                >
                                    Reset Filter
                                </button>
                            </div>

                            {showMobileFilter && (
                                <div className="mt-8">
                                    <button
                                        onClick={() => setShowMobileFilter(false)}
                                        className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl"
                                    >
                                        Terapkan Filter
                                    </button>
                                </div>
                            )}
                        </aside>

                        {/* Listing Grid */}
                        <div className="md:w-3/4 lg:w-4/5">
                            <div className="hidden md:flex justify-between items-center mb-6">
                                <h1 className="text-2xl font-bold text-slate-900">
                                    {city !== "all" ? `Properti di ${city}` : "Semua Properti"}
                                </h1>
                                <p className="text-slate-500 font-medium px-4 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
                                    {filteredProperties.length} Ditemukan
                                </p>
                            </div>

                            {filteredProperties.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                                    {filteredProperties.map((property) => (
                                        <div key={property.id} className="h-full">
                                            <PropertyCard property={property} />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
                                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                                        <Filter size={32} className="text-slate-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800 mb-2">Tidak Ada Properti Ditemukan</h3>
                                    <p className="text-slate-500 max-w-md mx-auto">
                                        Maaf, tidak ada properti yang sesuai dengan kriteria filter Anda. Silakan ubah filter untuk melihat hasil lainnya.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setCity("all");
                                            setType("all");
                                            setMinPrice("");
                                            setMaxPrice("");
                                        }}
                                        className="mt-6 bg-navy text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-900 transition-colors"
                                    >
                                        Reset Semua Filter
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </main>
            <BottomNav />
        </>
    );
}

export default function ListingPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-blue-600 font-bold">Memuat...</div>}>
            <ListingContent />
        </Suspense>
    );
}
