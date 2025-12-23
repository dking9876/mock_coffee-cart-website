import { Instagram } from "lucide-react";

const instaImages = [
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop", // Latte art
    "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1937&auto=format&fit=crop", // Coffee shop vibe
    "https://images.unsplash.com/photo-1517701604599-bb29b5c7fa32?q=80&w=1887&auto=format&fit=crop", // Pouring
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1887&auto=format&fit=crop", // Social
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1887&auto=format&fit=crop", // Coffee beans
    "https://images.unsplash.com/photo-1442512595367-deb27af8f401?q=80&w=2069&auto=format&fit=crop", // Pastry
    "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1887&auto=format&fit=crop", // Hands holding coffee
    "https://images.unsplash.com/photo-1507133750069-bef72f3704a9?q=80&w=2069&auto=format&fit=crop", // Dark aesthetic
    "https://images.unsplash.com/photo-1559496417-e7f25cb244f3?q=80&w=2071&auto=format&fit=crop", // Cookies
];

export default function InstagramFeed() {
    return (
        <section id="gallery" className="py-20 bg-white">
            <div className="container mx-auto px-4 text-center mb-12">
                <h2 className="text-4xl font-black text-primary-900 mb-4 flex justify-center items-center gap-3">
                    <Instagram className="text-secondary" size={40} />
                    הסטורי שלנו
                </h2>
                <p className="text-xl text-gray-700 mb-8">תייגו אותנו @streetcoffee_tlv ואולי תופיעו כאן!</p>
                <a
                    href="https://instagram.com/streetcoffee_tlv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-8 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
                >
                    עקבו אחרינו באינסטגרם 📸
                </a>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
                    {instaImages.map((src, idx) => (
                        <div key={idx} className="relative group overflow-hidden aspect-square cursor-pointer">
                            <img
                                src={src}
                                alt={`Instagram post ${idx + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-primary-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram className="text-white" size={32} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
