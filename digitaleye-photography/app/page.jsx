import Intro from "@/components/Intro";
import Stage from "@/components/Stage";
import Header from "@/components/Header";
import Gallery from "@/components/Gallery";
import Work from "@/components/Work";
import Services from "@/components/Services";
import About from "@/components/About";
import Blog from "@/components/Blog";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Book from "@/components/Book";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import ScrollCue from "@/components/ScrollCue";
import Fabs from "@/components/Fabs";
import BookPopup from "@/components/BookPopup";
import AdminModals from "@/components/AdminModals";
import RevealObserver from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <Intro />
      <Stage />

      <Header />

      <div className="wrap" id="top">
        <Gallery />
        <Work />
        <Services />
        <About />
        <Blog />
        <Reviews />
        <FAQ />
        <Book />
        <Location />

        <Footer />
      </div>

      <ScrollCue />
      <Fabs />
      <BookPopup />
      <AdminModals />
      <RevealObserver />
    </>
  );
}
