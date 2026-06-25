function HospitalProfile() {
  return (
    <div
      className="container-fluid p-5"
      style={{
        minHeight: "100vh",
        background: "#f8fbff",
      }}
    >
      <h1 className="fw-bold text-primary mb-4">
        🏥 Hospital Profile
      </h1>

      <div className="row">

        <div className="col-md-4">

          <div className="card p-4 text-center">

            <img
              src="https://cdn-icons-png.flaticon.com/512/2967/2967350.png"
              alt="Hospital"
              style={{
                width: "120px",
                margin: "auto",
              }}
            />

            <h3 className="mt-3">
              MediCare Hospital
            </h3>

            <p className="text-muted">
              Excellence in Healthcare
            </p>

          </div>

        </div>

        <div className="col-md-8">

          <div className="card p-4">

            <h3 className="mb-4">
              Hospital Information
            </h3>

            <div className="row">

              <div className="col-md-6 mb-3">
                <strong>Hospital Name:</strong>
                <br />
                MediCare Multi Speciality Hospital
              </div>

              <div className="col-md-6 mb-3">
                <strong>Established:</strong>
                <br />
                2010
              </div>

              <div className="col-md-6 mb-3">
                <strong>Total Doctors:</strong>
                <br />
                35+
              </div>

              <div className="col-md-6 mb-3">
                <strong>Total Beds:</strong>
                <br />
                250+
              </div>

              <div className="col-md-6 mb-3">
                <strong>Email:</strong>
                <br />
                medicarehospital@gmail.com
              </div>

              <div className="col-md-6 mb-3">
                <strong>Phone:</strong>
                <br />
                +91 8610648965
              </div>

              <div className="col-md-12 mb-3">
                <strong>Address:</strong>
                <br />
                123 Health Care Road,
                Chennai, Tamil Nadu,
                India - 600001
              </div>

              <div className="col-md-12">
                <strong>Departments:</strong>
                <br />
                Cardiology, Neurology,
                Orthopedics, Pediatrics,
                General Medicine, Emergency Care
              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="row mt-4">

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h2 className="text-primary">
              35+
            </h2>
            <p>Doctors</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h2 className="text-success">
              250+
            </h2>
            <p>Beds</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h2 className="text-danger">
              24/7
            </h2>
            <p>Emergency Service</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default HospitalProfile;