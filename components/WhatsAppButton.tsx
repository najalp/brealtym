import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
    phoneNumber: string; // misal: 6281234567890
    message: string;
}

export default function WhatsAppButton({ phoneNumber, message }: WhatsAppButtonProps) {
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    return (
        <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-[80px] md:bottom-6 right-4 md:right-6 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 active:scale-95 transition-all z-40 flex items-center justify-center animate-bounce-short"
            aria-label="Chat via WhatsApp"
        >
            <MessageCircle size={32} />
        </a>
    );
}
