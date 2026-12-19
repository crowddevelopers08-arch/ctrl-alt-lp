// import Header from "@/components/Header";
// import Hero from "@/components/Hero";
// import ServiceCards from "@/components/ServiceCards";
// import AboutUs from "@/components/AboutUs";
// import WeightManagementProgramme from "@/components/WeightManagementProgramme";
// import Services from "@/components/Services";
// import PlayVideo from "@/components/PlayVideo";
// import Testimonials from "@/components/Testimonials";
// import WhyChooseUs from "@/components/WhyChooseUs";
// import Doctors from "@/components/Doctors";
// import Appointment from "@/components/Appointment";
// import Blogs from "@/components/Blogs";
// import ProcessSteps from "@/components/ProcessSteps";
// import FAQ from "@/components/FAQ";
// import Footer from "@/components/Footer";
// import ScrollAnimations from "@/components/ScrollAnimations";

// export default function Home() {
//   return (
//     <>
//       <ScrollAnimations />
//       <Header />
//       <Hero />
//       {/* <ServiceCards /> */}
//       <AboutUs />
//       <WeightManagementProgramme />
//       <ProcessSteps />
//       <Services />
//       {/* <PlayVideo /> */}
//       {/* <Testimonials /> */}
//       {/* <WhyChooseUs /> */}
//       <Doctors />
//       <Appointment />
//       <FAQ />
//       {/* <Blogs /> */}
//       <Footer />
//     </>
//   );
// }

import Doctors from "@/components/generic/Doctors";
import FAQ from "@/components/generic/FAQ";
import Footer from "@/components/generic/Footer";
// import Footer from "@/components/generic/Footer";
import ProcessSteps from "@/components/generic/ProcessSteps";
import RahayuHero from "@/components/generic/RahayuHero";
import RecoveryServices from "@/components/generic/recoveryservices";
import NumbersSpeak from "@/components/generic/Treatment";
import TreatmentCards from "@/components/generic/TreatmentCards";

export default function Home() {
  return (
    <>
      <RahayuHero />
      <TreatmentCards />
      <RecoveryServices />
      <Doctors />
      <ProcessSteps />
      <FAQ />
      <Footer />
    </>
  );
}
