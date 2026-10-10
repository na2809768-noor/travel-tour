 import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Aboutimg from "../assets/2.jpg";
import Footer from "../components/Footer";
import Trip from "../components/Trip";
import ContactForm from "../components/ContactForm";
 function Contact (){
return(
    <>
    <Navbar />

      <Hero
        cName="hero-mid"
        heroImg={Aboutimg}
        title="Contact"
        btnClass="hide"

      />
      
       <Trip />
       <ContactForm />
      <Footer />
    </>
 
)

}

export default Contact;