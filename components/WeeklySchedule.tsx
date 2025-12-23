import { Calendar, MapPin, Clock } from "lucide-react";

const schedule = [
    { day: "ראשון", time: "08:00-12:00", location: "פארק הירקון", subLoc: "14:00-18:00 דיזנגוף" },
    { day: "שני", time: "08:00-13:00", location: "רוטשילד", subLoc: "15:00-19:00 אירוע פרטי" },
    { day: "שלישי", time: "08:00-12:00", location: "שרונה", subLoc: "14:00-18:00 פארק מאיר" },
    { day: "רביעי", time: "08:00-13:00", location: "רוטשילד", subLoc: "15:00-19:00 דיזנגוף" },
    { day: "חמישי", time: "08:00-12:00", location: "פארק הירקון", subLoc: "14:00-19:00 אירוע" },
    { day: "שישי", time: "07:00-13:00", location: "שוק הכרמל", subLoc: "" },
    { day: "שבת", time: "סגור", location: "", subLoc: "" },
];

export default function WeeklySchedule() {
    return (
        <section id="locations" className="py-20 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Text Info */}
                    <div className="lg:w-1/3">
                        <div className="bg-secondary/10 inline-flex items-center gap-2 px-4 py-2 rounded-full text-secondary font-bold mb-6">
                            <Calendar size={20} />
                            לוח זמנים שבועי
                        </div>
                        <h2 className="text-4xl font-black text-primary-900 mb-6">איפה אנחנו השבוע?</h2>
                        <p className="text-xl text-gray-700 mb-8">
                            העגלה שלנו זזה בכל העיר כדי להביא לכם את הקפה הכי טרי שיש.
                            תתפסו אותנו בפארק, בשדרה או בשוק!
                        </p>
                        <a
                            href="https://instagram.com/streetcoffee_tlv"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors text-lg"
                        >
                            📍 עקבו באינסטגרם לעדכונים בזמן אמת &larr;
                        </a>
                    </div>

                    {/* Schedule Grid */}
                    <div className="lg:w-2/3 w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-primary-100 p-6 md:p-8">
                        <div className="grid gap-4">
                            {schedule.map((item, index) => (
                                <div
                                    key={item.day}
                                    className={`flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl transition-colors hover:bg-gray-50 ${item.day === "שבת" ? "bg-gray-100 opacity-75" : "border-b border-gray-100 last:border-0"}`}
                                >
                                    <div className="flex items-center gap-4 w-32 shrink-0">
                                        <span className="font-bold text-xl text-primary-900">{item.day}</span>
                                    </div>

                                    {item.day === "שבת" ? (
                                        <div className="font-bold text-gray-500">נחים ואוגרים אנרגיה (סגור) 😴</div>
                                    ) : (
                                        <div className="flex flex-col md:flex-row gap-2 md:gap-8 flex-1">
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <div className="w-8 h-8 rounded-full bg-pop/20 flex items-center justify-center text-primary-900 shrink-0">
                                                    <Clock size={16} />
                                                </div>
                                                <span className="font-medium">{item.time}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-primary-900">
                                                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary shrink-0">
                                                    <MapPin size={16} />
                                                </div>
                                                <span className="font-bold">{item.location}</span>
                                            </div>
                                            {item.subLoc && (
                                                <div className="flex items-center gap-2 text-gray-500 text-sm md:mr-auto">
                                                    <span>→ {item.subLoc}</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
