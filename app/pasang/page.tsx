"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import { UploadCloud, CheckCircle2 } from "lucide-react";

export default function PasangPage() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        location: "",
        price: "",
        type: "jual",
        description: "",
    });

    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // WA Admin Number
        const waNumber = "6282155556666";

        const message = `Halo Banua Realty, saya ingin memasang iklan properti:
    
*Data Pemilik:*
Nama: ${formData.name}
No. HP: ${formData.phone}

*Data Properti:*
Tipe Transaksi: ${formData.type.toUpperCase()}
Lokasi: ${formData.location}
Harga: Rp ${formData.price}

*Deskripsi:*
${formData.description}

Mohon panduannya untuk langkah selanjutnya. Terima kasih.`;

        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank');
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-slate-50 pb-24 pt-8 md:pt-12">
                <div className="container mx-auto px-4 max-w-3xl">

                    <div className="text-center mb-10">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">Pasang Iklan Properti</h1>
                        <p className="text-slate-600 text-lg">
                            Jangkau ribuan calon pembeli potensial di Banjarmasin dan Banjarbaru.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
                        <div className="bg-blue-50 border-b border-blue-100 p-6 flex items-start gap-4">
                            <CheckCircle2 className="text-blue-600 shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-slate-800 text-lg">Proses Mudah & Cepat</h3>
                                <p className="text-slate-600 text-sm mt-1">
                                    Isi formulir singkat di bawah ini, dan agen kami akan segera menghubungi Anda melalui WhatsApp untuk proses verifikasi dan penayangan iklan.
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Nama Lengkap *</label>
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Contoh: Budi Santoso"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Nomor WhatsApp *</label>
                                    <input
                                        required
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Contoh: 081234567890"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Tipe Transaksi *</label>
                                    <select
                                        name="type"
                                        value={formData.type}
                                        onChange={handleChange}
                                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                                    >
                                        <option value="jual">Dijual</option>
                                        <option value="sewa">Disewakan</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Estimasi Harga (Rp) *</label>
                                    <input
                                        required
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Contoh: 500000000"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">Alamat Lengkap Properti *</label>
                                <input
                                    required
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">Deskripsi Singkat</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="Sebutkan fasilitas, luas tanah, bentuk sertifikat, dll."
                                ></textarea>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">Foto Utama Properti</label>
                                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 hover:bg-slate-50 transition-colors text-center relative">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    {imagePreview ? (
                                        <div className="flex flex-col items-center">
                                            <img src={imagePreview} alt="Preview" className="h-32 object-contain rounded-md mb-4 shadow-sm" />
                                            <span className="text-blue-600 font-medium text-sm">Ketuk untuk ganti foto</span>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center">
                                            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                                                <UploadCloud size={32} />
                                            </div>
                                            <p className="font-semibold text-slate-700 mb-1">Unggah Foto Properti</p>
                                            <p className="text-slate-500 text-sm">PNG, JPG, atau JPEG (Maks. 5MB)</p>
                                        </div>
                                    )}
                                </div>
                                <p className="text-xs text-slate-500 mt-2">*Foto ini hanya untuk pratinjau. Anda bisa mengirim lebih banyak foto ke agent via WhatsApp nanti.</p>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-md transition-all pt-4 block text-center"
                            >
                                Kirim Data via WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </main>
            <BottomNav />
        </>
    );
}
