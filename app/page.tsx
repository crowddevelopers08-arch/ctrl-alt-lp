import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import AboutUs from "@/components/AboutUs";
import Services from "@/components/Services";
import PlayVideo from "@/components/PlayVideo";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import Doctors from "@/components/Doctors";
import Appointment from "@/components/Appointment";
import Blogs from "@/components/Blogs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      {/* <ServiceCards /> */}
      <AboutUs />
      <Services />
      <PlayVideo />
      <Testimonials />
      <WhyChooseUs />
      <Doctors />
      <Appointment />
      <Blogs />
      <Footer />
    </>
  );
}
