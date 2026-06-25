function Dashboard() {
  return (
    <div
      className="container-fluid p-5"
      style={{
        minHeight: "100vh",
        background: "#f8fbff",
      }}
    >
      <h1
        className="fw-bold text-primary mb-5"
      >
        🏥 Hospital Dashboard
      </h1>

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card p-4 text-center">
            <h1 className="text-primary">250</h1>
            <h5>Total Patients</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 text-center">
            <h1 className="text-success">35</h1>
            <h5>Doctors</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 text-center">
            <h1 className="text-warning">120</h1>
            <h5>Appointments</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 text-center">
            <h1 className="text-danger">₹5L</h1>
            <h5>Revenue</h5>
          </div>
        </div>

      </div>

      <div className="row mt-5">

        <div className="col-md-8">

          <div className="card p-4">
            <h3>Welcome to MediCare</h3>

            <p className="mt-3">
              Manage patients, doctors,
              appointments and billing
              from one dashboard.
            </p>
          </div>

        </div>

        <div className="col-md-4">

          <div
            className="card p-4 text-center text-white"
            style={{
              background:
                "linear-gradient(135deg,#2563eb,#60a5fa)",
            }}
          >
            <h3>Today's Patients</h3>

            <h1 className="mt-3">
              52
            </h1>

            <p>
              12 New Admissions
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;