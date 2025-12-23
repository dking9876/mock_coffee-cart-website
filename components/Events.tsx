import { CheckCircle2, Music, Users, Briefcase, Sparkles } from "lucide-react";

export default function Events() {
    return (
        <section id="events" className="py-20 bg-primary-100">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Left Content (Text) */}
                    <div className="lg:w-1/2 space-y-8">
                        <h2 className="text-4xl lg:text-5xl font-black text-primary-900 leading-tight">
                            הזמינו אותנו <br /> <span className="text-secondary">לאירוע הבא שלכם</span>
                        </h2>
                        <p className="text-xl text-gray-700">
                            רוצים להפוך את האירוע שלכם לבלתי נשכח? קפה איכותי זה הסוד.
                            אנחנו מגיעים עם העגלה, המאפים והחיוך לכל מקום.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            {[
                                { icon: Sparkles, text: "תחנת קפה מלאה ומעוצבת" },
                                { icon: Users, text: "עד 100 איש בשעה" },
                                { icon: Briefcase, text: "ימי גיבוש וחברה" },
                                { icon: Music, text: "חתונות ואירועים פרטיים" },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-white/50 p-4 rounded-xl">
                                    <div className="bg-secondary text-white p-2 rounded-full">
                                        <item.icon size={20} />
                                    </div>
                                    <span className="font-bold text-primary-900">{item.text}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-primary-100/50">
                            <h3 className="text-xl font-bold text-primary-900 mb-4">איך זה עובד?</h3>
                            <ol className="space-y-4 relative border-r-2 border-primary-100 mr-4">
                                {[
                                    "שלחו הודעה או התקשרו",
                                    "מתאמים תאריך, שעה ומיקום",
                                    "אנחנו מגיעים שעה לפני להתארגנות",
                                    "כולם נהנים מקפה מושלם!",
                                ].map((step, i) => (
                                    <li key={i} className="flex items-center gap-4 relative">
                                        <div className="absolute -right-[23px] w-6 h-6 bg-secondary rounded-full border-4 border-white flex items-center justify-center text-[10px] text-white font-bold">
                                            {i + 1}
                                        </div>
                                        <span className="text-gray-700 font-medium mr-4">{step}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <a
                                href="#contact"
                                className="bg-primary hover:bg-primary-900 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all w-full sm:w-auto text-center"
                            >
                                הצעת מחיר לאירוע 🎉
                            </a>
                            <div className="text-primary-900 font-bold bg-white/80 px-6 py-2 rounded-full border border-primary-100">
                                מ-₪1,500 לאירוע (50 משקאות)
                            </div>
                        </div>
                    </div>

                    {/* Right Content (Image) */}
                    <div className="lg:w-1/2 relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="absolute inset-0 bg-primary/20 z-10 mix-blend-multiply" />
                            <img
                                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2574&auto=format&fit=crop"
                                alt="Coffee Catering Event"
                                className="w-full h-full object-cover aspect-[4/5]"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent z-20">
                                <p className="text-white font-bold text-xl">"הזמנו אותם לחתונה והיה מושלם!"</p>
                                <p className="text-white/80 text-sm mt-2">- דנה ורון</p>
                            </div>
                        </div>
                        {/* Decorative */}
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/30 rounded-full blur-2xl -z-10" />
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pop/30 rounded-full blur-2xl -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
}
