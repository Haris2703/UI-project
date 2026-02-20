import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { ScrollIndicator } from "@/components/ScrollIndicator";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] selection:bg-indigo-500/30">
      <Navbar />
      <Hero />
      <ScrollIndicator />
    </main>
  );
}
