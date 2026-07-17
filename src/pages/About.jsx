import aboutHostelImg from "../assets/images/about_hostel.png";
import "../styles/about.css";

function About() {
  return (
    <div className="about-page">
      {/* Hero Banner */}
      <section className="about-hero text-center py-5 mb-5 text-white">
        <div className="container">
          <h1 className="display-4 fw-bold">About Janani Hostels</h1>
          <p className="lead">Your premium choice for safe, comfortable, and affordable student accommodation in Ongole.</p>
        </div>
      </section>

      {/* Main About Section */}
      <section className="container mb-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <h2 className="mb-4 text-primary fw-semibold">A Home Away From Home</h2>
            <p className="text-secondary mb-3">
              Founded with the vision to provide students with a secure, academic-friendly, and nourishing living environment, Janani Hostels is more than just a place to sleep. We pride ourselves on creating a community where students can excel in their studies while enjoying a high standard of living.
            </p>
            <p className="text-secondary mb-3">
              We understand that moving away from family can be a big transition. That is why our friendly wardens and support staff work around the clock to maintain a welcoming atmosphere, solve any issues immediately, and look after the health and safety of every resident.
            </p>
            <div className="row mt-4 g-3">
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <span className="fs-3 me-2">📍</span>
                  <div>
                    <strong>Location</strong>
                    <p className="text-muted mb-0 small">Ongole, AP,523001</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <span className="fs-3 me-2">🎓</span>
                  <div>
                    <strong>Focus</strong>
                    <p className="text-muted mb-0 small">Student Comfort</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 text-center">
            <div className="about-image-wrapper shadow-lg rounded">
              <img
                src={aboutHostelImg}
                alt="Cozy Janani Hostel Dorm Room"
                className="img-fluid rounded about-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-light py-5 mb-5 border-top border-bottom">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="text-primary fw-semibold">Our Core Values</h2>
            <p className="text-muted">The principles that guide our everyday hostel management</p>
          </div>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="card h-100 p-4 border-0 shadow-sm value-card">
                <div className="value-icon mb-3 fs-1 text-primary">🛡️</div>
                <h5 className="fw-bold">Safety & Security</h5>
                <p className="text-muted small">CCTV surveillance, guarded entryways, and strict visitor verification for total peace of mind.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 p-4 border-0 shadow-sm value-card">
                <div className="value-icon mb-3 fs-1 text-warning">🍛</div>
                <h5 className="fw-bold">Hygienic Dining</h5>
                <p className="text-muted small">Nutritious meals cooked in a clean kitchen with fresh seasonal ingredients, served hot thrice a day.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 p-4 border-0 shadow-sm value-card">
                <div className="value-icon mb-3 fs-1 text-success">🧹</div>
                <h5 className="fw-bold">Cleanliness</h5>
                <p className="text-muted small">Daily housekeeping, regular sanitization of shared facilities, and pristine study rooms.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 p-4 border-0 shadow-sm value-card">
                <div className="value-icon mb-3 fs-1 text-info">🤝</div>
                <h5 className="fw-bold">Affordability</h5>
                <p className="text-muted small">Top-tier facilities and premium lodging simplified at student-friendly pricing with zero hidden costs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hostel Rules & Guidelines */}
      <section className="container mb-5 py-3">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="rules-box p-5 border rounded shadow-sm bg-white">
              <h2 className="text-center text-primary mb-4 fw-semibold">Hostel Rules & Regulations</h2>
              <p className="text-muted text-center mb-4 small">To maintain a disciplined, peaceful and focused environment, all residents must adhere to the following:</p>
              <ul className="list-group list-group-flush gap-3">
                <li className="list-group-item border-0 d-flex align-items-start px-0">
                  <span className="badge bg-primary rounded-pill me-3 mt-1">1</span>
                  <div>
                    <strong>Curfew Timing:</strong> Residents must return to the hostel premises by 9:00 PM daily. Prior permission from warden is required for exceptions.
                  </div>
                </li>
                <li className="list-group-item border-0 d-flex align-items-start px-0">
                  <span className="badge bg-primary rounded-pill me-3 mt-1">2</span>
                  <div>
                    <strong>Silence Hours:</strong> Quiet must be maintained from 10:00 PM to 6:00 AM to facilitate undisturbed self-study and sleeping schedules.
                  </div>
                </li>
                <li className="list-group-item border-0 d-flex align-items-start px-0">
                  <span className="badge bg-primary rounded-pill me-3 mt-1">3</span>
                  <div>
                    <strong>Visitor Policy:</strong> Day visitors are allowed in the visitor's lounge only. No guests or family members are permitted to stay overnight in rooms without warden authorization.
                  </div>
                </li>
                <li className="list-group-item border-0 d-flex align-items-start px-0">
                  <span className="badge bg-primary rounded-pill me-3 mt-1">4</span>
                  <div>
                    <strong>Resource Conservation:</strong> Make conscious effort to switch off fans, lights, and air conditioning (if applicable) when leaving the rooms. Save water.
                  </div>
                </li>
                <li className="list-group-item border-0 d-flex align-items-start px-0">
                  <span className="badge bg-primary rounded-pill me-3 mt-1">5</span>
                  <div>
                    <strong>Cleanliness:</strong> Rooms must be kept neat and clean. Garbage must be disposed of in designated waste bins only.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;