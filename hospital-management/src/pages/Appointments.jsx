import { useState } from "react";

function Appointments() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patient: "Arun Kumar",
      doctor: "Dr. Rajesh Kumar",
      date: "2026-06-20",
      time: "10:00",
      status: "Confirmed",
    },
  ]);

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    status: "Confirmed",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addAppointment = () => {
    if (
      !formData.patient ||
      !formData.doctor ||
      !formData.date ||
      !formData.time
    ) {
      alert("Please fill all fields");
      return;
    }

    const newAppointment = {
      id: appointments.length + 1,
      ...formData,
    };

    setAppointments([
      ...appointments,
      newAppointment,
    ]);

    setFormData({
      patient: "",
      doctor: "",
      date: "",
      time: "",
      status: "Confirmed",
    });
  };

  const deleteAppointment = (id) => {
    setAppointments(
      appointments.filter(
        (appointment) => appointment.id !== id
      )
    );
  };

  return (
    <div
      className="container-fluid p-5"
      style={{
        minHeight: "100vh",
        background: "#f8fbff",
      }}
    >
      <h1 className="fw-bold text-primary mb-4">
        📅 Appointment Management
      </h1>

      <div className="card p-4 mb-4">

        <h4 className="mb-3">
          Book Appointment
        </h4>

        <div className="row">

          <div className="col-md-3 mb-3">
            <input
              type="text"
              name="patient"
              value={formData.patient}
              onChange={handleChange}
              className="form-control"
              placeholder="Patient Name"
            />
          </div>

          <div className="col-md-3 mb-3">
            <input
              type="text"
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              className="form-control"
              placeholder="Doctor Name"
            />
          </div>

          <div className="col-md-2 mb-3">
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="col-md-2 mb-3">
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="col-md-2 mb-3">
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-select"
            >
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>

        </div>

        <button
          className="btn btn-primary"
          onClick={addAppointment}
        >
          Book Appointment
        </button>

      </div>

      <div className="card p-4">

        <h4 className="mb-3">
          Appointment Records
        </h4>

        <table className="table table-hover">

          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.id}</td>
                <td>{appointment.patient}</td>
                <td>{appointment.doctor}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.status}</td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteAppointment(
                        appointment.id
                      )
                    }
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Appointments;