import aboutData from "../data/about.json";
import "./../css/about.css";

function AboutSection() {
  const { mainImage } = aboutData;

  return (
    <section className="about-wrapper home-about">
      <div className="about-header">About Us</div>

      <div className="about-sides">
        <div className="about-side1">
          <img
            src={mainImage.src}
            alt={mainImage.alt}
            className="main-img"
          />
        </div>
        <div className="about-side2">
          <p className="about-text">
            Welcome to Aptech College of Engineering, proudly affiliated with ABC University. Located in the heart of Karachi, our college has built a strong reputation for academic excellence, innovation, and holistic student development. Our campus is recognized for its modern infrastructure, vibrant student life, and a tradition of producing skilled graduates who excel in both academics and professional fields.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
