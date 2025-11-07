import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "./Home";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Home />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
