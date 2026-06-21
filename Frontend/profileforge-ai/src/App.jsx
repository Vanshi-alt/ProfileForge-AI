import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Generator from "./components/Generator";
import Footer from "./components/Footer";
import Features from "./components/Features";
import { Toaster } from "react-hot-toast"; // Don't forget this for the copy notifications!

function App() {
  return (
    <div className="bg-[#0B0B0B] min-h-screen selection:bg-indigo-500/30">
      <Toaster position="bottom-right" />
      <Navbar />
      <Hero />
      <Generator />
      <Features />
      <Footer />
    </div>
  );
}

export default App;