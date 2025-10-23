import React from "react";


const about = () => {
  return (
    <div className="about-section container my-5 p-4 rounded-4 shadow-sm">
      <h2 className="text-center fw-bold mb-4 text-dark">About Us</h2>

      <p className="about-text">
        <strong>Tatito Projects</strong> is a dynamic and forward-thinking technology company
        that specializes in the development of high-performance mobile apps and engaging games.
      </p>

      <p className="about-text">
        Founded by a team of passionate tech enthusiasts, we are driven by a relentless pursuit
        of innovation and a commitment to delivering exceptional digital solutions to our clients.
      </p>

      <p className="about-text">
        With a diverse and talented team of developers, designers, and strategists, we combine
        cutting-edge technologies with a deep understanding of user behaviour to create applications
        and games that not only captivate audiences but also drive business success.
      </p>

      <p className="about-text">
        Our focus on continuous research and development ensures that we stay at the forefront
        of the rapidly evolving digital landscape, empowering us to deliver transformative
        solutions that redefine the industry standards.
      </p>

       <h3 className="fw-bold mt-5 text-dark about-title">Our History</h3>
      <p className="about-text">
        At Tatito Projects we lead the way in innovation, transforming ambitious ideas into intuitive
        and impactful digital experiences. Our expertise spans diverse industries, demonstrated through
        our work in education, environmental sustainability, finance, and philanthropy. We deliver tailored
        solutions that prioritize excellence and drive real-world impact. Our team comprises informed
        authorities in the tech world with over five years of strong experience in software product
        development. We excel in addressing the unique challenges and opportunities across various sectors,
        ensuring that we provide cutting-edge solutions that meet your needs. Join us in creating a future
        where technology and innovation know no limits.
      </p>

      {/* --- Vision Statement --- */}
      <h3 className="fw-bold mt-4 text-dark about-title">Vision Statement</h3>
      <p className="about-text">
        Our vision is to become the preeminent leader in the app and game development industry,
        renowned for our cutting-edge solutions, exceptional customer service, and a driving passion for
        creating transformative digital experiences. We aim to inspire and enable our clients to achieve
        their goals, one innovative project at a time.
      </p>

      {/* --- Mission Statement --- */}
      <h3 className="fw-bold mt-4 text-dark about-title">Mission Statement</h3>
      <p className="about-text">
        At the heart of Tatito Projects lies a unwavering commitment to empowering our clients with
        innovative digital solutions that push the boundaries of what’s possible. We strive to be the
        trusted partner that helps businesses and individuals unlock their full potential through the
        power of technology.
      </p>

      {/* --- Values --- */}
      <h3 className="fw-bold mt-4 text-dark about-title">Our Values</h3>
      <ul className="about-text about-list">
        <li><strong>We Think Alone:</strong> We listen to your story and ask important questions to find out the exact goal for your work.</li>
        <li><strong>We Listen:</strong> We use our experience and expertise to create a plan for work that suits your goals.</li>
        <li><strong>We Are Fast:</strong> We are passionate about what we do and deliver better results within a reasonable and responsible time.</li>
      </ul>

      <p className="about-text mt-3">
        At Tatito Projects & Mano Group of Solutions we are committed to pushing the boundaries of IT & Non-IT Projects,
        Marketing & including app and game development. With our forward-thinking approach and cutting-edge technology,
        we create exceptional digital experiences that captivate and engage users across various platforms.
      </p>
      <div className="text-center mt-5">
        <img
          src="image3.png"
          alt="Non-Voice Process Overview"
          width="1300"
          style={{ borderRadius: "12px" }}
        /></div>
         <h3 className="fw-bold mt-5 text-dark about-title">Founder & CEO</h3>
      <p className="about-text">
        <strong>Manoj Kumar Vanam</strong>
      </p>
      <p className="about-text">
        At Tatito Projects & Mano Group Of Solutions we lead the way in innovation, transforming
        ambitious ideas into intuitive and impactful digital experiences. Our expertise spans diverse
        industries, demonstrated through our work in education, environmental sustainability, finance,
        and philanthropy. We deliver tailored solutions that prioritize excellence and drive real-world impact.
        Our team comprises informed authorities in the tech world with over five years of strong experience
        in software product development. We excel in addressing the unique challenges and opportunities
        across various sectors, ensuring that we provide cutting-edge solutions that meet your needs.
      </p>
       <div className="employees-section d-flex align-items-center my-5">
  {/* Left Image */}
  <div className="employees-image me-4">
    <img
      src="image4.jpg"
      alt="Employees Overview"
      className="img-fluid rounded-4"
    />
  </div>

  {/* Right Text */}
  <div className="employees-text">
    <h3 className="fw-bold text-dark mb-3">Employees</h3>
    <p>
      We are having well-experienced and loyal employees in all domains: Marketing people, 
      Telecallers, Digital Marketers, Web Designers, Teaching Faculty, IT Engineers, Real Estate Engineers, 
      Site Engineers, and Marketers. We lead the way in innovation, transforming ambitious ideas 
      into intuitive and impactful digital experiences. Our expertise spans diverse industries.industries, demonstrated through our work in education, environmental sustainability, finance, and
philanthropy. We deliver tailored solutions that priorities excellence and drive real-world impact. Our
team comprises informed authorities in the tech world with over five years of strong experience in
software product development. We excel in addressing the unique challenges and opportunities
across various sectors, ensuring that we provide cutting-edge solutions that meet your needs.
    </p>
  </div>
</div>

{/* --- 6+ Years Experience / Our Journey --- */}
<div className="journey-section my-5 p-4 rounded-4 shadow-sm">
  <h3 className="fw-bold text-dark mb-3">6+ Years of Experience</h3>
  <p className="journey-text">
    Our project started in Tele-calling, an international project from Texas. Later, we moved to the Real Estate industry,
    where we experienced marketing, engineering, building houses, promotions on social media, and digital marketing.
    Through digital marketing, we gained more satisfied customers with promotions across all social media platforms.
    Later, we expanded into the education field, including consultancy and institutions, collaborating with several colleges
    and IT companies. At Tatito Projects & Mano Group of Solutions, we are committed to pushing the boundaries of IT &
    Non-IT projects, marketing, and app & game development. With our forward-thinking approach and cutting-edge technology,
    we create exceptional digital experiences that captivate and engage users across various platforms.
  </p>
</div>
<div className="text-center mt-5">
        <img
          src="image5.png"
          alt="Non-Voice Process Overview"
          width="1300"
          style={{ borderRadius: "12px" }}
        /></div>

     {/* --- Why Choose Us --- */}
<div className="chooseus-section my-5 p-4 rounded-4 shadow-sm">
  <h3 className="fw-bold text-dark mb-3">Why Choose Us</h3>
  <p className="chooseus-text">
    We strive to be the trusted partner that helps businesses and individuals unlock their full potential
    through the power of technology.
  </p>
  <ul className="chooseus-list">
    <li><strong>In-Depth Understanding:</strong> We live and breathe blockchain, ensuring that you receive cutting-edge solutions that drive real-world impact.</li>
    <li><strong>Tailored Solutions:</strong> We craft bespoke blockchain-based services that align with your objectives and foster sustainable growth.</li>
    <li><strong>Reliability & Transparency:</strong> Trust is vital for successful partnerships. We prioritize integrity, transparency, and collaboration, providing well-informed decisions and regular updates.</li>
  </ul>
</div>

    </div>
  );
};

export default about;
