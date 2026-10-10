import Navbar from "../components/Navbar";
import SignUpForm from "../components/SignUpForm";
import Footer from "../components/Footer";
import "../components/SignUpStyles.css";
function SignUp() {
  return (
    <>
      <Navbar />
      <div className="signup-page">
        <SignUpForm />
      </div>
      <Footer />
    </>
  );
}

export default SignUp;