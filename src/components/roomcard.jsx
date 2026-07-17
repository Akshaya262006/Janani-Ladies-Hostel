import { useNavigate } from "react-router-dom";

function RoomCard({
  title,
  price,
  description,
  image,
  onBook
}) {
  const navigate = useNavigate();

  return (
    <div className="card shadow h-100">
      {image ? (
        <img
          src={image}
          alt={title}
          style={{
            height: "200px",
            width: "100%",
            objectFit: "cover"
          }}
        />
      ) : (
        <div
          style={{
            height: "200px",
            background: "#dbeafe",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "22px",
            color: "#0d6efd",
            fontWeight: "bold"
          }}
        >
          Room Image
        </div>
      )}

      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h4>{title}</h4>

          <h5 className="text-primary mb-3">
            ₹ {price}/month
          </h5>

          <p className="card-text text-secondary mb-4">
            {description}
          </p>
        </div>

        {onBook ? (
          <button
            className="btn btn-primary w-100 mt-auto"
            onClick={onBook}
          >
            Book Now
          </button>
        ) : (
          <button
            className="btn btn-primary w-100 mt-auto"
            onClick={() => navigate("/rooms")}
          >
            View Details
          </button>
        )}
      </div>
    </div>
  );
}

export default RoomCard;