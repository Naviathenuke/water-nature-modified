import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import { Droplets } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Simple Navbar Overlay */}
      <nav className="absolute top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-8 py-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Droplets className="w-8 h-8 text-teal-300" />
            <span className="text-2xl font-bold tracking-tight">Nature Water</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-white/90 font-medium">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Process</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <button className="hidden md:block bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full border border-white/20 transition-all">
            Login
          </button>
        </div>
      </nav>

      <Hero />
      <Process />
      <Pricing />
      <Footer />
    </main>
  );
}
