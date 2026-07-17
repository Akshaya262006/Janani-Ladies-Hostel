import FacilityCard from "../components/FacilityCard";
import "../styles/facilities.css";

function Facilities() {
  const allFacilities = [
    {
      icon: "📶",
      title: "High-Speed Wi-Fi",
      description: "Continuous high-speed internet connectivity across all floors and study halls for seamless online learning."
    },
    {
      icon: "🍛",
      title: "Hygienic Dining",
      description: "Delicious, nutritious food cooked in clean facilities and served thrice a day, with a dedicated evening tea snack."
    },
    {
      icon: "🛡️",
      title: "24/7 Security & CCTV",
      description: "Complete safety with round-the-clock security staff, gate locks, and extensive CCTV camera coverage in common areas."
    },
    {
      icon: "🧺",
      title: "Laundry Service",
      description: "Regular laundry and washing services available to save students time for their academics."
    },
    {
      icon: "🚿",
      title: "24/7 Hot & Cold Water",
      description: "Continuous water supply with modern geysers for hot water and RO drinking water purifiers on every floor."
    },
    {
      icon: "📚",
      title: "Quiet Study Hall",
      description: "A well-lit, quiet study room equipped with comfortable chairs and tables to encourage focused preparation."
    },
    {
      icon: "🛏️",
      title: "Fully Furnished Rooms",
      description: "Comfortable beds, individual wooden wardrobes, study tables, and chairs in every single or sharing room."
    },
    {
      icon: "🚲",
      title: "Two-Wheeler Parking",
      description: "Ample, secure parking space inside the hostel gates for student vehicles with round-the-clock safety checks."
    },
    {
      icon: "🏥",
      title: "Medical Assistance",
      description: "Immediate first-aid care available in the hostel and ties with local clinics for emergency doctor-on-call support."
    }
  ];

  const weeklyMenu = [
    {
      day: "Monday",
      breakfast: "Idli with Sambar & Chutney",
      lunch: "Rice, Dal, Veg Fry, Sambar, Curd",
      snacks: "Tea / Coffee & Onion Pakoda",
      dinner: "Roti, Curry, White Rice, Rasam, Curd"
    },
    {
      day: "Tuesday",
      breakfast: "Puri Ala Kurma & Chutney",
      lunch: "Rice, Tomato Pappu, Bendakaya Fry, Majjiga Pulusu",
      snacks: "Tea / Coffee & Biscuits",
      dinner: "Veg Biryani, Raita, Curd Rice"
    },
    {
      day: "Wednesday",
      breakfast: "Dosa with Ginger Chutney",
      lunch: "Rice, Dal, Chicken Curry / Egg Masala (Veg: Paneer Curry), Curd",
      snacks: "Tea / Coffee & Mirchi Bajji",
      dinner: "Roti, Aloo Kurma, Rice, Curd"
    },
    {
      day: "Thursday",
      breakfast: "Mysore Bonda & Chutney",
      lunch: "Rice, Spinach Dal, Dondakaya Fry, Charu, Curd",
      snacks: "Tea / Coffee & Veg Cutlet",
      dinner: "Roti, Dal Fry, Jeera Rice, Curd"
    },
    {
      day: "Friday",
      breakfast: "Upma / Semiya Bath & Pickle",
      lunch: "Rice, Beerakaya Pappu, Potato Fry, Sambar, Curd",
      snacks: "Tea / Coffee & Punugulu",
      dinner: "Roti, Mixed Veg Curry, Rice, Butter Milk"
    },
    {
      day: "Saturday",
      breakfast: "Pesarattu with Ginger Chutney",
      lunch: "Rice, Leafy Vegetable Pappu, Ivy Gourd Fry, Curd",
      snacks: "Tea / Coffee & Samosa",
      dinner: "Roti, Kadai Paneer, Rice, Curd"
    },
    {
      day: "Sunday",
      breakfast: "Special Ravva Dosa & Chutney",
      lunch: "Special Veg Pulao, Paneer Masala, Sweet (Kheer), Papad, Curd",
      snacks: "Tea / Coffee & Banana",
      dinner: "Light Khichdi, Tomato Pickle, Hot Milk / Curd"
    }
  ];

  return (
    <div className="facilities-page">
      {/* Hero Banner */}
      <section className="facilities-hero text-center py-5 mb-5 text-white">
        <div className="container">
          <h1 className="display-4 fw-bold">Hostel Facilities</h1>
          <p className="lead">Experience high-quality amenities curated for a comfortable and productive student lifestyle.</p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="container mb-5">
        <div className="text-center mb-5">
          <h2 className="text-primary fw-semibold">What We Offer</h2>
          <p className="text-muted">A comprehensive range of services included in your accommodation fee</p>
        </div>
        <div className="row g-4">
          {allFacilities.map((fac, index) => (
            <div key={index} className="col-md-4">
              <FacilityCard
                icon={fac.icon}
                title={fac.title}
                description={fac.description}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Food Menu Section */}
      <section className="bg-light py-5 border-top border-bottom">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="text-primary fw-semibold">Weekly Food Menu</h2>
            <p className="text-muted">Healthy, tasty, and hygienic home-style Andhra meals served daily</p>
          </div>
          <div className="table-responsive shadow rounded-3 bg-white p-3">
            <table className="table table-hover table-striped align-middle mb-0 text-center">
              <thead className="table-primary text-white">
                <tr>
                  <th scope="col" style={{ width: "15%" }}>Day</th>
                  <th scope="col">Breakfast (8:00 AM)</th>
                  <th scope="col">Lunch (1:00 PM)</th>
                  <th scope="col">Evening Snacks (5:00 PM)</th>
                  <th scope="col">Dinner (8:00 PM)</th>
                </tr>
              </thead>
              <tbody>
                {weeklyMenu.map((item, index) => (
                  <tr key={index}>
                    <td className="fw-bold text-primary">{item.day}</td>
                    <td>{item.breakfast}</td>
                    <td>{item.lunch}</td>
                    <td className="text-muted">{item.snacks}</td>
                    <td>{item.dinner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-4">
            <p className="text-muted small">
              * Note: We use pure RO purified water for cooking. Special meals are served on festivals and designated holidays.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Facilities;