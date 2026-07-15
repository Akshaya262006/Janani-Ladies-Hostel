function FacilityCard({ icon, title, description }) {
  return (
    <div className="card shadow text-center h-100">

      <div className="card-body">

        <div
          style={{
            fontSize: "50px",
            marginBottom: "20px"
          }}
        >
          {icon}
        </div>

        <h4>{title}</h4>

        <p>{description}</p>

      </div>

    </div>
  );
}

export default FacilityCard;