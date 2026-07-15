import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content container">

        <h1>Welcome to Janani Hostels</h1>

        <p>
          Safe, Comfortable and Affordable Hostel for Students.
          Experience a home away from home with quality facilities.
        </p>

        <div className="hero-buttons">
          <button className="btn btn-warning btn-lg me-3">
            View Rooms
          </button>

          <button className="btn btn-outline-light btn-lg">
            Contact Us
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;