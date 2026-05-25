import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Licenses from "@/components/Licenses";
import Instructors from "@/components/Instructors";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Licenses />
      <Instructors />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
