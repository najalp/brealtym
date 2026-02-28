import Link from "next/link";
import Image from "next/image";
import { MapPin, Bed, Bath, Maximize } from "lucide-react";
import { Property } from "@/types/property";
import { formatPrice } from "@/utils/formatPrice";

export default function PropertyCard({ property }: { property: Property }) {
    return (
        <Link href={`/property/${property.slug}`} className="group block h-full">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col h-full">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    {property.featured && (
                        <div className="absolute top-3 left-3 z-10 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                            Unggulan
                        </div>
                    )}
                    <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm text-navy text-xs font-bold px-2 py-1 rounded-md shadow-sm uppercase tracking-wider">
                        {property.type}
                    </div>
                    <Image
                        src={property.images[0]}
                        alt={property.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                <div className="p-4 flex flex-col flex-grow">
                    <div className="flex items-center gap-1.5 text-slate-500 mb-2">
                        <MapPin size={14} className="flex-shrink-0" />
                        <span className="text-xs font-medium truncate">{property.city}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 leading-tight mb-3 line-clamp-2 min-h-[40px] group-hover:text-blue-700 transition-colors">
                        {property.title}
                    </h3>
                    <p className="text-blue-700 font-bold text-lg mb-4 mt-auto">
                        {formatPrice(property.price)}
                    </p>

                    <div className="flex items-center gap-4 text-slate-600 text-sm border-t border-slate-100 pt-3">
                        <div className="flex items-center gap-1.5" title="Kamar Tidur">
                            <Bed size={16} />
                            <span>{property.bedrooms}</span>
                        </div>
                        <div className="flex items-center gap-1.5" title="Kamar Mandi">
                            <Bath size={16} />
                            <span>{property.bathrooms}</span>
                        </div>
                        <div className="flex items-center gap-1.5 ml-auto" title="Luas Tanah">
                            <Maximize size={16} />
                            <span>{property.landSize} m²</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
