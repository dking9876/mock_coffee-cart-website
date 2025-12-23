import { Heart } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-20 bg-background overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Image Side (First in DOM -> Right in RTL) */}
                    <div className="lg:w-1/2 relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl mr-8 lg:mr-0"> {/* Margin handling */}
                            <img
                                src="https://images.unsplash.com/photo-1542181961-9590d0c79dab?q=80&w=2670&auto=format&fit=crop"
                                alt="Roy and Shira"
                                className="w-full h-full object-cover aspect-square"
                            />
                        </div>
                        {/* Decorative Frame */}
                        <div className="absolute top-8 -right-8 w-full h-full border-4 border-secondary rounded-3xl -z-10 hidden lg:block" />
                    </div>

                    {/* Text Side (Second in DOM -> Left in RTL) */}
                    <div className="lg:w-1/2 space-y-6">
                        <div className="inline-flex items-center gap-2 text-secondary font-bold text-lg">
                            <Heart className="fill-current" size={24} />
                            <span>הסיפור שלנו</span>
                        </div>

                        <h2 className="text-4xl lg:text-5xl font-black text-primary-900 leading-tight">
                            מי אנחנו?
                        </h2>

                        <div className="text-xl text-gray-700 leading-relaxed space-y-4">
                            <p>
                                היי! אנחנו <span className="font-bold text-primary-900">רועי ושירה</span>, זוג שאוהב קפה ותל אביב.
                                התחלנו את 'קפה ברחוב' מהחלום להביא קפה איכותי לכולם בלי בית קפה.
                            </p>
                            <p>
                                כל בוקר אנחנו מכינים את העגלה, טוחנים פולים טריים, ויוצאים לרחוב עם חיוך.
                                קפה טוב זה לא רק טעם - זה חיבור בין אנשים.
                            </p>
                            <p className="font-medium text-primary-900">
                                בואו תמצאו אותנו! ☕💛
                            </p>
                        </div>

                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Signature_sample.svg/1200px-Signature_sample.svg.png"
                            alt="Signature"
                            className="h-16 opacity-50"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}
