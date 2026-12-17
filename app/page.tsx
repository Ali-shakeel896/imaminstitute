import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import AccreditationBar from "@/components/sections/AccreditationBar";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Programs from "@/components/sections/Programs";
import WhyUs from "@/components/sections/WhyUs";
import Vision from "@/components/sections/Vision";
import ClinicalPartners from "@/components/sections/ClinicalPartners";
import News from "@/components/sections/News";
import AdmissionsCTA from "@/components/sections/AdmissionsCTA";
import TrustBar from "@/components/sections/TrustBar";
import WelcomeVideo from "@/components/layout/WelcomeVideo";

const FacultySlider = dynamic(() => import("@/components/sections/FacultySlider"));
const Gallery = dynamic(() => import("@/components/sections/Gallery"));

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <WelcomeVideo />
      <AccreditationBar />
      <About />
      <Stats />
      <Programs />
      <WhyUs />
      <Vision />
      <FacultySlider />
      <ClinicalPartners />
      <Gallery />
      <News />
      <AdmissionsCTA />
      <TrustBar />
    </div>
  );
}
