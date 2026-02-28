"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Heart, PlusCircle } from "lucide-react";

export default function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { label: "Home", href: "/", icon: Home },
        { label: "Cari", href: "/listing", icon: Search },
        { label: "Favorit", href: "#", icon: Heart },
        { label: "Pasang", href: "/pasang", icon: PlusCircle },
    ];

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-2 px-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
            <ul className="flex justify-between items-center">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                        <li key={item.label}>
                            <Link
                                href={item.href}
                                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${isActive ? "text-navy font-semibold" : "text-slate-500 hover:text-navy"
                                    }`}
                            >
                                <Icon size={24} className={isActive ? "fill-navy/10 stroke-[2.5px]" : "stroke-[1.5px]"} />
                                <span className="text-[10px] mt-1">{item.label}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
