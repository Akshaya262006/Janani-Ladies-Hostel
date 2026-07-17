import { useState } from "react";
import RoomCard from "../components/Roomcard";
import aboutHostelImg from "../assets/images/single share.jpeg";
import aboutHostelImc from "../assets/images/double share.jpeg";
import aboutHostelImv from "../assets/images/triple share.jpeg";
import "../styles/rooms.css";

function Rooms() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [selectedRoomType, setSelectedRoomType] = useState("");
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    phone: "",
    moveInDate: "",
    notes: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const roomsList = [
    {
      title: "Single Room ",
      price: "5000",
      description: "Comfortable, well-ventilated private room with a dedicated study table, individual wardrobe, and attached private bathroom.",
      image: aboutHostelImg,
      type: "Single",
      ac: false
    },
    {
      title: "Double Sharing ",
      price: "3500",
      description: "Comfortable and budget-friendly room for two students with individual desks, cupboards, and attached bathroom.",
      image: aboutHostelImc,
      type: "Sharing",
      ac: false
    },
    {
      title: "Triple Sharing ",
      price: "2800",
      description: "Affordable room for three students. Equipped with study chairs, individual lockers, bunk beds, and attached bathroom.",
      image: aboutHostelImv,
      type: "Sharing",
      ac: false
    },
  ];

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const handleBookNow = (roomTitle) => {
    setSelectedRoomType(roomTitle);
    setShowInquiryModal(true);
    setSubmitted(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInquiryForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (inquiryForm.name && inquiryForm.phone && inquiryForm.moveInDate) {
      setSubmitted(true);
      // Reset form after delay
      setTimeout(() => {
        setShowInquiryModal(false);
        setInquiryForm({ name: "", phone: "", moveInDate: "", notes: "" });
        setSubmitted(false);
      }, 3000);
    }
  };

  const filteredRooms = roomsList.filter((room) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Single") return room.type === "Single";
    if (activeFilter === "Sharing") return room.type === "Sharing";
    if (activeFilter === "AC") return room.ac === true;
    return true;
  });

  return (
    <div className="rooms-page">
      {/* Hero Banner */}
      <section className="rooms-hero text-center py-5 mb-5 text-white">
        <div className="container">
          <h1 className="display-4 fw-bold">Rooms & Pricing</h1>
          <p className="lead">Choose the perfect living space that fits your comfort level and budget preferences.</p>
        </div>
      </section>

      {/* Interactive Filters */}
      <section className="container mb-5">
        <div className="text-center mb-4">
          <h2 className="text-primary fw-semibold">Available Accommodations</h2>
          <p className="text-muted">Filter rooms by sharing type or air-conditioning facility</p>
        </div>

        <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap">
          {["All", "Single", "Sharing", "AC"].map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`btn px-4 py-2 fw-medium rounded-pill transition-all ${
                activeFilter === cat
                  ? "btn-primary shadow"
                  : "btn-outline-primary"
              }`}
            >
              {cat === "All"
                ? "All Rooms"
                : cat === "Single"
                ? "Single Rooms"
                : cat === "Sharing"
                ? "Sharing Rooms"
                : "AC Rooms Only"}
            </button>
          ))}
        </div>

        {/* Rooms Grid */}
        <div className="row g-4 justify-content-center">
          {filteredRooms.length > 0 ? (
            filteredRooms.map((room, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <RoomCard
                  title={room.title}
                  price={room.price}
                  description={room.description}
                  image={room.image}
                  onBook={() => handleBookNow(room.title)}
                />
              </div>
            ))
          ) : (
            <div className="text-center py-5">
              <h4 className="text-muted">No rooms match your filter choice.</h4>
            </div>
          )}
        </div>
      </section>

      {/* Custom Booking Inquiry Modal */}
      {showInquiryModal && (
        <div className="modal-backdrop-custom d-flex justify-content-center align-items-center">
          <div className="modal-content-custom p-4 rounded-3 shadow-lg bg-white position-relative">
            <button
              onClick={() => setShowInquiryModal(false)}
              className="btn-close position-absolute top-0 end-0 m-3"
              aria-label="Close"
            ></button>

            {!submitted ? (
              <>
                <h3 className="text-primary mb-3">Booking Inquiry</h3>
                <p className="text-muted small mb-4">
                  Fill in your details below. Our warden will call you to confirm room availability for <strong>{selectedRoomType}</strong>.
                </p>

                <form onSubmit={handleFormSubmit}>
                  <div className="mb-3">
                    <label className="form-label small fw-bold">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={inquiryForm.name}
                      onChange={handleInputChange}
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-bold">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={inquiryForm.phone}
                      onChange={handleInputChange}
                      className="form-control"
                      placeholder="Enter 10-digit mobile number"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-bold">Preferred Move-in Date</label>
                    <input
                      type="date"
                      name="moveInDate"
                      value={inquiryForm.moveInDate}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-bold">Additional Notes (Optional)</label>
                    <textarea
                      name="notes"
                      value={inquiryForm.notes}
                      onChange={handleInputChange}
                      className="form-control"
                      rows="2"
                      placeholder="Any specific requests or questions"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 py-2">
                    Submit Inquiry
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-5">
                <span className="fs-1 text-success">✅</span>
                <h4 className="text-success mt-3 fw-bold">Inquiry Submitted!</h4>
                <p className="text-muted mt-2">
                  Thank you, <strong>{inquiryForm.name}</strong>. We have received your booking inquiry for <strong>{selectedRoomType}</strong>.
                </p>
                <p className="text-muted small">Our team will contact you shortly.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Rooms;