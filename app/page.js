import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import Skills from "@/app/components/Skills";
import Projects from "@/app/components/Projects";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";

console.log("Navbar:", Navbar);
console.log("Navbar type:", typeof Navbar);
console.log("Navbar $$typeof:", Navbar?.$$typeof);
console.log("Navbar properties:", Object.getOwnPropertyNames(Navbar));
console.log("NAVBAR TYPE:", typeof Navbar);


export default function HomePage() {
  return (
    <div>
      <main>
        <Navbar />
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}