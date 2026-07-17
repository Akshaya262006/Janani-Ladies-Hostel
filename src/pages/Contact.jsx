import "../styles/Contact.css";

function Contact() {
  return (
    <div id="contact" className="contact-container">
      <h1>Contact Us</h1>

      <h3>Janani Hostels</h3>

      <p>📍 Address: Janani Ladies Hostel Branch, Pandaripuram, Ongole, Andhra Pradesh, India</p>

      <p>📞 Phone: +91 88860 44788</p>

      <p>📧 Email: jananihostels@gmail.com</p>

      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61262.62770363293!2d80.36935239765627!3d16.327326091947153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4b018fccffc485%3A0x445d45b85ae2ec1e!2sJanani%20Ladies%20Hostel%20-%202!5e0!3m2!1sen!2sin!4v1784216615701!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Janani Hostel Location"
        ></iframe>
      </div>

      <form>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="Enter your phone number"
          required
        />

        <label>Course Interested</label>
        <input
          type="text"
          placeholder="Enter course name"
        />

        <label>Message</label>
        <textarea
          placeholder="Write your enquiry here"
        ></textarea>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contact;