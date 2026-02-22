import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import AcademicsSection from "../components/AcademicsSection";
import AdmissionsSection from "../components/AdmissionsSection";
import GallerySection from "../components/GallerySection";
import ContactSection from "../components/ContactSection";
import InfoCard from "../components/InfoCard";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaTrophy,
  FaCalendarAlt,
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <section className="py-12 bg-white">
          <div className="container-wide mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <InfoCard
                icon={FaUsers}
                title="Total Students"
                value="2,500+"
                description="From primary to senior secondary"
                delay={0}
              />
              <InfoCard
                icon={FaChalkboardTeacher}
                title="Teaching Staff"
                value="150+"
                description="Qualified and experienced educators"
                delay={0.1}
              />
              <InfoCard
                icon={FaTrophy}
                title="Years of Excellence"
                value="38+"
                description="Dedicated to quality education"
                delay={0.2}
              />
              <InfoCard
                icon={FaCalendarAlt}
                title="Annual Events"
                value="50+"
                description="Sports, arts, and academic competitions"
                delay={0.3}
              />
            </div>
          </div>
        </section>
        <AboutSection />
        <AcademicsSection />
        <AdmissionsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
