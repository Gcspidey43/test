import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import EnhancedFAQ from "@/components/EnhancedFAQ";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <HowItWorks />
      <Testimonials />
      <EnhancedFAQ />
      <TrustStrip />
      <Footer />
    </div>
  );
};

export default Home;
