import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Price from "@/components/Price";
import Program from "@/components/Program";
import About from "@/components/About";
import RegisterForm from "@/components/RegisterForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Price />
        <Program />
        <About />
        <RegisterForm />
      </main>
      <Footer />
    </>
  );
}
