function RoomCard({ title, price, description }) {
  return (
    <div className="card shadow h-100">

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

      <div className="card-body">

        <h4>{title}</h4>

        <h5 className="text-primary mb-3">
          ₹ {price}/month
        </h5>

        <p>{description}</p>

        <button className="btn btn-primary">
          View Details
        </button>

      </div>

    </div>
  );
}

export default RoomCard;