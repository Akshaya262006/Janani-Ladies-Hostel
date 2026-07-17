import Hero from "../components/Hero";
import RoomCard from "../components/roomCard";
import FacilityCard from "../components/FacilityCard";
import aboutHostelImg from "../assets/images/single share.jpeg";
import aboutHostelImc from "../assets/images/double share.jpeg";
import aboutHostelImv from "../assets/images/triple share.jpeg";
import "../styles/Home.css";

function Home() {
  return (
    <>

      <Hero />

      {/* About */}

      <section className="container section">

        <h2 className="section-title">
          About Janani Hostels
        </h2>

        <p className="section-text">

          Janani Hostels provides a safe, peaceful and
          affordable living environment for students.

          Our hostel offers comfortable rooms, hygienic
          food, Wi-Fi, security and a friendly atmosphere
          that feels like home.

        </p>

      </section>

      {/* Rooms */}

      <section className="container section">

        <h2 className="section-title">
          Featured Rooms
        </h2>

        <div className="row g-4">

          <div className="col-md-4">

            <RoomCard
              image={aboutHostelImg}
              title="Single Room"
              price="5000"
              description="Private room with study table and attached bathroom."
            />

          </div>

          <div className="col-md-4">

            <RoomCard
              image={aboutHostelImc}
              title="Double Sharing"
              price="3500"
              description="Comfortable room for two students."
            />

          </div>

          <div className="col-md-4">

            <RoomCard
              image={aboutHostelImv}
              title="Triple Sharing"
              price="2800"
              description="Affordable accommodation for students."
            />

          </div>

        </div>

      </section>

      {/* Facilities */}

      <section className="container section">

        <h2 className="section-title">
          Our Facilities
        </h2>

        <div className="row g-4">

          <div className="col-md-3">

            <FacilityCard

              icon="📶"

              title="Free Wi-Fi"

              description="High-speed internet available."

            />

          </div>

          <div className="col-md-3">

            <FacilityCard

              icon="🍛"

              title="Healthy Food"

              description="Fresh breakfast, lunch and dinner."

            />

          </div>

          <div className="col-md-3">

            <FacilityCard

              icon="🛡️"

              title="24x7 Security"

              description="CCTV and security staff."

            />

          </div>

          <div className="col-md-3">

            <FacilityCard

              icon="🧺"

              title="Laundry"

              description="Weekly laundry service."

            />

          </div>

        </div>

      </section>

    </>
  );
}

export default Home;