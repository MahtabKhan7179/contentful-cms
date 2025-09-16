import heroImg from "./assets/hero.svg"
const Hero = () => {

    return <section className="hero">
        <div className="hero-center">
            <div className="hero-title">
                <h2>Contentful CMS</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia cumque accusamus iure nemo molestiae optio, modi dicta ea, esse vel earum quam magni nisi, quo veniam neque culpa unde explicabo!</p>
            </div>
            <div className="img-container">
                <img src={heroImg} alt="hero image" className="img" />
            </div>
        </div>

    </section>;
}

export default Hero;