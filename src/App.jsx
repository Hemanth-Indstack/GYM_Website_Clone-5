import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LiveClasses from "./components/LiveClasses";
import GetActive from "./components/GetActive";
import WeightLoss from "./components/WeightLoss";
import PopularClasses from "./components/PopularClasses";
import Trainers from "./components/Trainers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Hero />
        <LiveClasses />
        <GetActive />
        <WeightLoss />
        <PopularClasses />
        <Trainers />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
