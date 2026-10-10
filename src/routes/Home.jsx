import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import img from "../assets/12.jpg";
import Destination from "../components/Destination";
import Trip from "../components/Trip";


function Home() {
  return (
    <>
      <Navbar />

      <Hero
        cName="hero"
        heroImg={img}
        title="Your Journey Your Story"
        text="Choose Your Favourite Destination"
        buttontext="Travel Plan"
        url="/"
        btnClass="show"

      />
      <Destination />
      <Trip />
      <Footer />
    </>
  );
}

export default Home;