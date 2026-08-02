import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/sections/Hero";
import TrustedBy from "@/sections/TrustedBy";
import Services from "@/sections/Services";
import FeatureSections from "@/sections/features/FeatureSections";
import DashboardShowcase from "@/sections/DashboardShowcase";
import WorkflowTimeline from "@/sections/WorkflowTimeline";
import WhyChooseUs from "@/sections/WhyChooseUs";
import CaseStudies from "@/sections/CaseStudies";
import Testimonials from "@/sections/Testimonials";
import Pricing from "@/sections/Pricing";
import FAQ from "@/sections/FAQ";
import FinalCTA from "@/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <FeatureSections />
        <DashboardShowcase />
        <WorkflowTimeline />
        <WhyChooseUs />
        <CaseStudies />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
