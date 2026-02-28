import { notFound } from "next/navigation";
import Image from "next/image";
import { properties } from "@/data/properties";
import { formatPrice } from "@/utils/formatPrice";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import WhatsAppButton from "@/components/WhatsAppButton";
import { MapPin, Bed, Bath, Maximize, CheckCircle2 } from "lucide-react";

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const property = properties.find((p) => p.slug === params.slug);
    if (!property) return { title: "Properti Tidak Ditemukan" };

    return {
        title: `${property.title} | Banua Realty Media`,
        description: property.description.substring(0, 160),
        openGraph: {
            title: property.title,
            description: property.description.substring(0, 160),
            images: [property.images[0]],
        }
    };
}

export default function PropertyDetail({ params }: { params: { slug: string } }) {
    const property = properties.find((p) => p.slug === params.slug);

    if (!property) return notFound();

    // Format WhatsApp message
    const waMessage = `Halo Banua Realty, saya tertarik dengan properti: *${property.title}* (${property.type.toUpperCase()}) yang berlokasi di ${property.city}. Mohon informasi lebih lanjut.`;
    // Nomor WA Admin (Contoh)
    const waNumber = "6282155556666";

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-slate-50 pb-32 md:pb-12">
                {/* Image Gallery */}
                <div className="w-full bg-slate-900 border-b border-slate-200">
                    <div className="container mx-auto max-w-6xl">
                        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar">
                            {property.images.map((img, i) => (
                                <div key={i} className="relative w-full md:w-2/3 lg:w-1/2 shrink-0 aspect-video snap-center md:snap-start">
                                    <Image
                                        src={img}
                                        alt={`${property.title} - Foto ${i + 1}`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                                        priority={i === 0}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 max-w-4xl mt-6 md:mt-10">
                    {/* Header */}
                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 mb-6">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-full text-sm uppercase tracking-wide">
                                {property.type}
                            </span>
                            <span className="flex items-center gap-1.5 text-slate-500 font-medium">
                                <MapPin size={16} /> {property.city}
                            </span>
                            {property.featured && (
                                <span className="flex items-center gap-1 text-amber-600 font-bold bg-amber-50 px-3 py-1 rounded-full text-sm">
                                    <CheckCircle2 size={16} /> Unggulan
                                </span>
                            )}
                        </div>

                        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                            {property.title}
                        </h1>
                        <p className="text-3xl md:text-5xl font-bold text-blue-700">
                            {formatPrice(property.price)}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Left Column - Details */}
                        <div className="md:col-span-2 space-y-6">
                            {/* Specs */}
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                                <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">Spesifikasi Properti</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    <div className="flex flex-col">
                                        <span className="text-slate-500 text-sm mb-1">Kamar Tidur</span>
                                        <span className="font-bold flex items-center gap-2"><Bed size={18} className="text-slate-400" /> {property.bedrooms}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-slate-500 text-sm mb-1">Kamar Mandi</span>
                                        <span className="font-bold flex items-center gap-2"><Bath size={18} className="text-slate-400" /> {property.bathrooms}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-slate-500 text-sm mb-1">Luas Tanah</span>
                                        <span className="font-bold flex items-center gap-2"><Maximize size={18} className="text-slate-400" /> {property.landSize} m²</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-slate-500 text-sm mb-1">Luas Bangunan</span>
                                        <span className="font-bold flex items-center gap-2"><Maximize size={18} className="text-slate-400" /> {property.buildingSize} m²</span>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                                <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">Deskripsi</h2>
                                <div className="prose prose-slate max-w-none">
                                    <p className="whitespace-pre-line text-slate-700 leading-relaxed">
                                        {property.description}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Map & Contact */}
                        <div className="space-y-6">
                            {/* Map */}
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-20">
                                <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">Lokasi</h2>
                                <div className="aspect-square w-full rounded-xl overflow-hidden bg-slate-100 mb-6 relative">
                                    <iframe
                                        src={property.locationEmbedUrl}
                                        className="absolute inset-0 w-full h-full border-0"
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Peta Lokasi"
                                    ></iframe>
                                </div>

                                <h3 className="font-bold text-slate-900 mb-2">Tertarik dengan Properti ini?</h3>
                                <p className="text-sm text-slate-500 mb-4">Hubungi agen kami segera untuk jadwalkan survey lokasi atau tanya-tanya lebih lanjut.</p>

                                <a
                                    href={`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full text-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl transition-colors"
                                >
                                    Chat WhatsApp Sekarang
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <WhatsAppButton phoneNumber={waNumber} message={waMessage} />
            <BottomNav />
        </>
    );
}
