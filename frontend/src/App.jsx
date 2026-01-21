import NavBar from '../src/components/navbar/Navbar'
import HeroSection from "./components/hero/HeroSection";
import SingleGatewaySection from "./components/gateway/SingleGatewaySection";
import FeaturesSection from "./components/features/FeaturesSection";
import CTASection from "./components/cta/CTASection";
import Footer from "./components/footer/Footer";

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <NavBar />
      <HeroSection />
      <SingleGatewaySection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
