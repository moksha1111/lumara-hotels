import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import HandpickedHotels from './components/sections/HandpickedHotels';
import PopularDestinations from './components/sections/PopularDestinations';
import PerfectStay from './components/sections/PerfectStay';
import MobileApp from './components/sections/MobileApp';
import Stats from './components/sections/Stats';
import About from './components/sections/About';
import WhyChooseUs from './components/sections/WhyChooseUs';
import OurJourney from './components/sections/OurJourney';
import MeetTeam from './components/sections/MeetTeam';
import HowItWorks from './components/sections/HowItWorks';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <HandpickedHotels />
        <PopularDestinations />
        <PerfectStay />
        <MobileApp />
        <Stats />
        <About />
        <WhyChooseUs />
        <OurJourney />
        <MeetTeam />
        <HowItWorks />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
