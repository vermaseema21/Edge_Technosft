import Navbar from "./components/Navbar";
import Lms from "./components/Lms";
import CardSection from "./components/Card";
import TrustedSection from "./components/TrustedSection";
import AboutSection from "./components/AboutSection";
import IntegrationSection from "./components/IntegrationSection";
import EnquiryFaqSection from "./components/EnquiryFaqSection";
import Footer from "./components/FooterSection";

export default function App() {
  return (
    <>
      <Navbar />
      <Lms />
      <CardSection />
      <TrustedSection />
      <AboutSection />
      <IntegrationSection />
      <EnquiryFaqSection />
      <Footer />
    </> 
  );
}
