import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#ffffff",
        padding: "15px 30px",
        borderBottom: "1px solid #dbeafe",
      }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center">

        <h3
          style={{
            color: "#2563eb",
            fontWeight: "700",
            margin: 0,
          }}
        >
          🏥 MediCare
        </h3>

        <div>

          <Link
            to="/dashboard"
            className="btn btn-outline-primary me-2"
          >
            Dashboard
          </Link>

          <Link
            to="/patients"
            className="btn btn-outline-primary me-2"
          >
            Patients
          </Link>

          <Link
            to="/doctors"
            className="btn btn-outline-primary me-2"
          >
            Doctors
          </Link>

          <Link
            to="/appointments"
            className="btn btn-outline-primary me-2"
          >
            Appointments
          </Link>

          <Link
            to="/billing"
            className="btn btn-outline-primary me-2"
          >
            Billing
          </Link>

          <Link
            to="/profile"
            className="btn btn-primary"
          >
            Profile
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;