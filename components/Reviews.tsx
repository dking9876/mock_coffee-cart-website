import { Star } from "lucide-react";

const reviews = [
    {
        name: "תומר מ.",
        text: "הקפה הכי טוב! רועי ושירה תמיד עם חיוך. הלאטה מושלם.",
        stars: 5,
    },
    {
        name: "מיכל ל.",
        text: "הזמנו לאירוע חברה - WOW! כולם התלהבו. ממליצה!",
        stars: 5,
    },
    {
        name: "יונתן ש.",
        text: "פוגש אותם כל שבוע. הקולד ברו הכי טוב בעיר 💚",
        stars: 5,
    },
];

export default function Reviews() {
    return (
        <section className="py-20 bg-primary-900 text-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black mb-4">לקוחות מספרים</h2>
                    <p className="text-primary-100/80 text-lg">תודה שאתם בוחרים בנו כל בוקר מחדש</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, idx) => (
                        <div key={idx} className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                            <div className="flex gap-1 mb-4 text-yellow-400">
                                {[...Array(review.stars)].map((_, i) => (
                                    <Star key={i} size={20} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-lg leading-relaxed mb-6 font-medium">"{review.text}"</p>
                            <div className="font-bold text-secondary">{review.name}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
