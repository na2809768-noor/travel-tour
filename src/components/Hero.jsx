import "./HeroStyles.css";

function Hero(props) {
  return (
    <div className={props.cName}>
      {props.heroImg && <img src={props.heroImg} alt="Travel" />}


      <div className="hero-text">
        <h1>{props.title}</h1>
        <p>{props.text}</p>
                <a  href={props.url} className={props.btnClass}>
                    {props.buttontext}</a>
      </div>
    </div>
  );
}

export default Hero;