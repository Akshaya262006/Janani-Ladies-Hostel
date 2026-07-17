import { useState } from "react";
import aboutHostelImg from "../assets/images/about_hostel.png";
import diningHallImg from "../assets/images/dining hall.jpeg";
import aboutHostelImc from "../assets/images/double share.jpeg";
import aboutHostelImv from "../assets/images/triple share.jpeg";
import hostelimg from "../assets/images/hostel 1.jpeg";
import heroImg from "../assets/images/hero.png";
import "../styles/gallery.css";

function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryImages = [
    {
      src: aboutHostelImg,
      category: "Rooms",
      title: "Cozy Bunk Beds Room",
      description: "Comfortable metal-frame bunk beds with warm wooden floors and natural lighting."
    },
    {
      src: diningHallImg,
      category: "Dining",
      title: "Spacious Dining Area",
      description: "Clean, hygienic dining hall setup with spacious wooden tables and chairs."
    },
    
    {
      src: heroImg,
      category: "Amenities",
      title: "Hostel Exterior / Reception",
      description: "Safe and welcoming entrance and lobby area for students."
    },
    {
      src: aboutHostelImg,
      category: "Rooms",
      title: "Individual Wardrobes",
      description: "Spacious lockers and wardrobes assigned to each student for personal belongings."
    },
    {
      src: diningHallImg,
      category: "Dining",
      title: "RO Water Drinking Station",
      description: "Continuous availability of pure, chilled mineral drinking water."
    },
    
    {
      src: aboutHostelImg,
      category: "Amenities",
      title: "Secured Dorm Corridor",
      description: "Well-lit and clean corridors monitored with round-the-clock CCTV cameras."
    },
    {
      src: aboutHostelImc,
      category: "Amenities",
      title: "double sharing room ",
      description: "Well-lit and clean corridors monitored with round-the-clock CCTV cameras."
    }
  ];

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const filteredImages = galleryImages.filter((img) => {
    if (activeFilter === "All") return true;
    return img.category === activeFilter;
  });

  const openLightbox = (indexInFiltered) => {
    // Find absolute index in the filtered list
    setLightboxIndex(indexInFiltered);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const showNextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="gallery-page">
      {/* Hero Banner */}
      <section className="gallery-hero text-center py-5 mb-5 text-white">
        <div className="container">
          <h1 className="display-4 fw-bold">Life at Janani</h1>
          <p className="lead">Take a visual tour of our bedrooms, dining facilities, common spaces, and study areas.</p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="container mb-5">
        <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap">
          {["All", "Rooms", "Dining", "Study Area", "Amenities"].map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`btn px-4 py-2 fw-medium rounded-pill transition-all ${
                activeFilter === cat
                  ? "btn-primary shadow"
                  : "btn-outline-primary"
              }`}
            >
              {cat === "All" ? "All Photos" : cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="row g-4">
          {filteredImages.map((img, index) => (
            <div key={index} className="col-sm-6 col-md-4 col-lg-3">
              <div 
                className="gallery-card shadow-sm rounded-3 overflow-hidden position-relative"
                onClick={() => openLightbox(index)}
              >
                <img 
                  src={img.src} 
                  alt={img.title} 
                  className="img-fluid gallery-thumbnail"
                />
                <div className="gallery-overlay d-flex flex-column justify-content-end p-3 text-white">
                  <span className="badge bg-warning text-dark align-self-start mb-2 small">{img.category}</span>
                  <h5 className="mb-0 fw-semibold">{img.title}</h5>
                  <p className="small mb-0 opacity-75">{img.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="lightbox-backdrop d-flex justify-content-center align-items-center" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">✕</button>
          <button className="lightbox-nav lightbox-prev" onClick={showPrevImage} aria-label="Previous">◀</button>
          
          <div className="lightbox-content text-center" onClick={(e) => e.stopPropagation()}>
            <img 
              src={filteredImages[lightboxIndex].src} 
              alt={filteredImages[lightboxIndex].title} 
              className="lightbox-image rounded"
            />
            <div className="lightbox-caption mt-3 text-white p-3 rounded">
              <span className="badge bg-warning text-dark mb-2">{filteredImages[lightboxIndex].category}</span>
              <h4>{filteredImages[lightboxIndex].title}</h4>
              <p className="mb-0 text-light opacity-90">{filteredImages[lightboxIndex].description}</p>
            </div>
          </div>

          <button className="lightbox-nav lightbox-next" onClick={showNextImage} aria-label="Next">▶</button>
        </div>
      )}
    </div>
  );
}

export default Gallery;