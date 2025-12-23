import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LocationBanner from "@/components/LocationBanner";
import MenuSection from "@/components/MenuSection";
import WeeklySchedule from "@/components/WeeklySchedule";
import Events from "@/components/Events";
import InstagramFeed from "@/components/InstagramFeed";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <LocationBanner />
      <MenuSection />
      <WeeklySchedule />
      <Events />
      <InstagramFeed />
      <About />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
