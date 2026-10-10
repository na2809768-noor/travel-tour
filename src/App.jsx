import "./index.css";
import { Route, Routes } from "react-router-dom";
import Home from "./routes/Home.jsx";
import About from "./routes/About.jsx";
import Contact from "./routes/Contacts.jsx";
import Service from "./routes/Service.jsx";
import SignUp from "./routes/SignUp.jsx";

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/about" element={<About/>}></Route>
<Route path="/contact" element={<Contact/>}></Route>
<Route path="/service" element={<Service/>}></Route>
<Route path="/signup" element={<SignUp />} />
      </Routes>
      
      
    </div>
  );
}