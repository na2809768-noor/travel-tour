import "./DestinationStyles.css";
import DestinationData from "./DestinationData";
import Mountain1 from "../assets/1.jpg";
import Mountain2 from "../assets/2.jpg";
import Mountain3 from "../assets/3.jpg";
import Mountain4 from "../assets/4.jpg";

const Destination = () => {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p>Tours give you the opportunity to see alot within a time frame.</p>

      
         <DestinationData
          
         className="first-des"
         heading="Taal Volcano, Batangas"
         text="Taal Volcano, Batangas is one of the most beautiful and famous natural
  attractions in the Philippines. Located in the middle of Taal Lake, this
  unique volcano offers stunning views and an unforgettable travel experience.
  Visitors can enjoy the scenic surroundings, explore the beautiful landscape,
  and discover the natural beauty of the area. It is a popular destination for
  travelers who want to enjoy nature, adventure, and peaceful views away from
  busy city life."
  img1={Mountain1}
  img2={Mountain2} />
  <DestinationData
  className="first-des-reverse"
  heading="Mt. Daguldul Batangas"
         text="Taal Volcano, Batangas is one of the most beautiful and famous natural
  attractions in the Philippines. Located in the middle of Taal Lake, this
  unique volcano offers stunning views and an unforgettable travel experience.
  Visitors can enjoy the scenic surroundings, explore the beautiful landscape,
  and discover the natural beauty of the area. It is a popular destination for
  travelers who want to enjoy nature, adventure, and peaceful views away from
  busy city life."
  img1={Mountain3}
  img2={Mountain4}
  
  />
  
    </div>
    
  );
};

export default Destination;