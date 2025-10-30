import React from "react";

const AboutUs = () => {
  // Inline styles
  const companyMainStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/about.jpg)`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    height: '80vh',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const aboutSectionStyle = {
    fontSize: '60px',
    textAlign: 'center',
    color: 'white',
    textShadow: '2px 2px 8px rgba(0,0,0,0.7)',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)'
  };

  const aboutChairmanStyle = {
    backgroundColor: 'rgba(244,244,244,1)',
    padding: '20px',
    borderRadius: '10px',
    marginTop: '20px'
  };

  return (
    <div>
      {/* Hero Section */}
      <section style={companyMainStyle}>
        <h1 style={aboutSectionStyle}>About Harvest Connect</h1>
      </section>

      {/* About Content */}
      <section className="container py-4">
        <div className="row">

          {/* Left Column: Company Info */}
          <div className="col-md-7 col-12 reveal fade-left">
            <h2 className="py-2">Our Mission</h2>
            <p>
              Harvest Connect is a farm-to-consumer e-commerce platform connecting <strong>local farmers directly with consumers</strong>. Our mission is to make fresh, organic produce accessible while empowering farmers with fair pricing and a larger market reach.
            </p>
            <p>
              We offer a variety of <strong>fruits, vegetables, grains, and other farm products</strong>, all sourced directly from trusted farmers. We ensure quality, freshness, and timely delivery for every order.
            </p>
            <p>
              With <strong>user-friendly navigation, search functionality, and responsive design</strong>, shopping for fresh produce has never been easier.
            </p>
            <p>
              Join Harvest Connect and be part of a <strong>sustainable food ecosystem</strong> that benefits both farmers and consumers.
            </p>

            <h2 className="py-2">Our History</h2>
            <p>
              Founded in 2020, Harvest Connect started with a small group of passionate individuals aiming to transform the traditional food supply chain. Over the years, we have grown into a reliable platform serving thousands of customers while supporting hundreds of farmers.
            </p>

            <h2 className="py-2">Our Values</h2>
            <ul>
              <li><strong>Sustainability:</strong> Promoting eco-friendly farming and minimizing waste.</li>
              <li><strong>Transparency:</strong> Ensuring farmers and consumers have clear information about products and pricing.</li>
              <li><strong>Community:</strong> Supporting local communities and fostering strong relationships with farmers.</li>
              <li><strong>Innovation:</strong> Leveraging technology to simplify and enhance the farm-to-table experience.</li>
            </ul>

            <h2 className="py-2">Our Technology</h2>
            <p>
              Our platform uses <strong>advanced analytics, real-time inventory tracking, and secure payment systems</strong> to provide a seamless experience. From easy navigation to automated delivery tracking, we ensure customers receive their orders efficiently and reliably.
            </p>

            <h2 className="py-2">Sustainability & Impact</h2>
            <p>
              By connecting consumers directly with farmers, we reduce the carbon footprint associated with traditional supply chains. Our initiatives include <strong>eco-friendly packaging, support for organic farming, and waste reduction programs</strong>.
            </p>
            <p>
              Every order placed through Harvest Connect contributes to a healthier planet and strengthens the local agricultural economy.
            </p>
          </div>

          {/* Right Column: Founder / Image */}
          <div className="col-md-5 col-12 reveal fade-right">
            <div>
              <img 
                src={process.env.PUBLIC_URL + "/person.png"} 
                alt="Founder" 
                style={{ width: '30%', borderRadius: '10px' }} 
              />
            </div>
            <div style={aboutChairmanStyle}>
              <h4>Our Founder</h4>
              <h6>Vinay Kumar Reddy</h6>
              <h5 className="py-2">Vision & Leadership</h5>
              <p>
               Vinay founded Harvest Connect to <strong>bridge the gap between farmers and consumers</strong>, creating a fair, transparent, and sustainable marketplace.
              </p>
              <p>
                She leads with a focus on innovation, customer satisfaction, and community growth, ensuring the platform empowers farmers and delights consumers alike.
              </p>
              <p>
                Jane strongly believes in <strong>leveraging technology for social good</strong> and frequently collaborates with local farming communities to enhance their growth and sustainability practices.
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default AboutUs;
