import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import AboutUs from "@/components/AboutUs";
import WeightManagementProgramme from "@/components/WeightManagementProgramme";
import Services from "@/components/Services";
import PlayVideo from "@/components/PlayVideo";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import Doctors from "@/components/Doctors";
import Appointment from "@/components/Appointment";
import Blogs from "@/components/Blogs";
import ProcessSteps from "@/components/ProcessSteps";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import ScrollAnimations from "@/components/ScrollAnimations";

export default function Home() {
  return (
    <>
      <ScrollAnimations />
      <Header />
      <Hero />
      {/* <ServiceCards /> */}
      <AboutUs />
      <WeightManagementProgramme />
      <ProcessSteps />
      <Services />
      {/* <PlayVideo /> */}
      {/* <Testimonials /> */}
      {/* <WhyChooseUs /> */}
      {/* <Doctors /> */}
      <Appointment />
      <FAQ />
      {/* <Blogs /> */}
      <Footer />
    </>
  );
}
