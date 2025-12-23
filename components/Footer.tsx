import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, MapPin, Coffee } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-text text-background pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand & Social */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-2xl font-bold text-secondary">
                            <Coffee size={32} />
                            <span>קפה ברחוב</span>
                        </div>
                        <p className="text-gray-300 max-w-xs">
                            הקפה הכי טוב בעיר, בדיוק איפה שאתה. עגלת קפה ניידת עם נשמה ואהבה לקפה.
                        </p>
                        <div className="flex items-center gap-4">
                            <a
                                href="https://instagram.com/streetcoffee_tlv"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-primary hover:bg-secondary p-2 rounded-full transition-colors text-white"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="#"
                                className="bg-primary hover:bg-secondary p-2 rounded-full transition-colors text-white"
                            >
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-primary-100">קישורים מהירים</h3>
                        <ul className="space-y-3">
                            {[
                                { name: "דף הבית", href: "#" },
                                { name: "תפריט", href: "#menu" },
                                { name: "אירועים", href: "#events" },
                                { name: "מי אנחנו", href: "#about" },
                                { name: "צור קשר", href: "#contact" },
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-300 hover:text-secondary transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-primary-100">צור קשר</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-300">
                                <Phone className="text-secondary" size={20} />
                                <span dir="ltr">054-7890123</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-300">
                                <Mail className="text-secondary" size={20} />
                                <span>hello@streetcoffee.co.il</span>
                            </li>
                            <li className="flex items-start gap-3 text-gray-300">
                                <MapPin className="text-secondary shrink-0" size={20} />
                                <span>תל אביב והמרכז (בדקו את המיקום היומי!)</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
                    <p>© 2025 קפה ברחוב | SiteSprint</p>
                </div>
            </div>
        </footer>
    );
}
