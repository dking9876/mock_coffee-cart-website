"use client";

import { Send } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row rtl:flex-row-reverse border border-primary-100">

                    {/* Contact Info Sidebar */}
                    <div className="bg-secondary p-10 text-white md:w-2/5 flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-black mb-6">פרטי התקשרות</h3>
                            <p className="mb-8 opacity-90">נשמח לשמוע מכם! שלחו הודעה או התקשרו.</p>

                            <div className="space-y-6">
                                <div>
                                    <div className="text-sm font-bold opacity-75 uppercase mb-1">טלפון</div>
                                    <div className="text-lg font-medium" dir="ltr">054-7890123</div>
                                </div>
                                <div>
                                    <div className="text-sm font-bold opacity-75 uppercase mb-1">דוא"ל</div>
                                    <div className="text-lg font-medium">hello@streetcoffee.co.il</div>
                                </div>
                                <div>
                                    <div className="text-sm font-bold opacity-75 uppercase mb-1">אינסטגרם</div>
                                    <div className="text-lg font-medium">@streetcoffee_tlv</div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 text-sm opacity-75">
                            * מענה מהיר בוואטסאפ
                        </div>
                    </div>

                    {/* Form */}
                    <div className="p-10 md:w-3/5">
                        <h2 className="text-3xl font-black text-primary-900 mb-8">דברו איתנו</h2>
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">שם מלא</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
                                    placeholder="איך קוראים לך?"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">טלפון</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
                                    placeholder="05X-XXXXXXX"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">סוג פנייה</label>
                                <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all appearance-none cursor-pointer">
                                    <option>סתם שאלה</option>
                                    <option>הזמנת אירוע</option>
                                    <option>פרגון</option>
                                    <option>אחר</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">הודעה</label>
                                <textarea
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all resize-none"
                                    placeholder="מה רצית להגיד לנו?"
                                ></textarea>
                            </div>

                            <button
                                type="button" // Static for now
                                className="w-full bg-primary-900 text-white font-bold py-4 rounded-xl hover:bg-primary transition-colors flex items-center justify-center gap-2"
                            >
                                <span>שלח הודעה</span>
                                <Send size={18} />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
