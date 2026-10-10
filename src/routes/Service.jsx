
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Aboutimg from "../assets/11.jpg";
import Footer from "../components/Footer";
import Trip from "../components/Trip";

function Service (){
return(
    <>
   <Navbar />

      <Hero
        cName="hero-mid"
        heroImg={Aboutimg}
        title="Service"
        btnClass="hide"


      />
       <Trip />
      <Footer />
    </>
)
}

export default Service;