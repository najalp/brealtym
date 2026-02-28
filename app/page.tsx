import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredProperties = properties.filter((p) => p.featured).slice(0, 4);
  const latestProperties = [...properties].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 6);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-24 md:pb-12">
        {/* Hero Section */}
        <section className="relative bg-navy text-white pt-16 pb-32 px-4">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            <div className="absolute top-12 -left-24 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto max-w-4xl text-center relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
              Temukan Properti Impian di <span className="text-blue-400">Banua</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Portal properti terpercaya untuk wilayah Banjarmasin dan Banjarbaru. Jual, beli, dan sewa properti lebih mudah dan cepat.
            </p>
          </div>
        </section>

        {/* Action / Search Bar */}
        <div className="container mx-auto px-4 -mt-16 relative z-20">
          <SearchBar />
        </div>

        {/* Featured Properties */}
        <section className="container mx-auto px-4 mt-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Properti Unggulan</h2>
              <p className="text-slate-500 hidden sm:block">Pilihan properti terbaik dan paling direkomendasikan</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>

        {/* Latest Properties */}
        <section className="container mx-auto px-4 mt-20 mb-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Properti Terbaru</h2>
              <p className="text-slate-500 hidden sm:block">Listing properti yang baru saja ditambahkan</p>
            </div>
            <Link href="/listing" className="hidden sm:flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors group">
              Lihat Semua <ArrowRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/listing" className="inline-flex items-center justify-center w-full bg-white border border-slate-200 text-blue-600 font-semibold py-3 rounded-lg hover:bg-slate-50 transition-colors">
              Lihat Semua Properti
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 mb-16">
          <div className="bg-gradient-to-r from-navy to-blue-900 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Punya Properti untuk Dijual?</h2>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
                Iklankan properti Anda di Banua Realty Media dan jangkau ribuan calon pembeli potensial di Banjarmasin dan Banjarbaru.
              </p>
              <Link href="/pasang" className="inline-block bg-white text-navy font-bold py-4 px-10 rounded-xl hover:bg-slate-100 hover:scale-105 transition-all shadow-lg text-lg">
                Pasang Iklan Sekarang
              </Link>
            </div>
          </div>
        </section>
      </main>
      <BottomNav />
    </>
  );
}
