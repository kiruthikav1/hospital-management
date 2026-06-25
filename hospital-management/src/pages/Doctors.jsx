import { useState } from "react";

function Doctors() {
  const [doctors, setDoctors] = useState([
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      experience: 10,
      contact: "9876543210",
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: "Neurologist",
      experience: 8,
      contact: "9876501234",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
    contact: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addDoctor = () => {
    if (
      !formData.name ||
      !formData.specialization ||
      !formData.experience ||
      !formData.contact
    ) {
      alert("Please fill all fields");
      return;
    }

    const newDoctor = {
      id: doctors.length + 1,
      ...formData,
    };

    setDoctors([...doctors, newDoctor]);

    setFormData({
      name: "",
      specialization: "",
      experience: "",
      contact: "",
    });
  };

  const deleteDoctor = (id) => {
    setDoctors(
      doctors.filter((doctor) => doctor.id !== id)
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
        👨‍⚕️ Doctors Management
      </h1>

      <div className="card p-4 mb-4">

        <h4 className="mb-3">
          Add New Doctor
        </h4>

        <div className="row">

          <div className="col-md-3 mb-3">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Doctor Name"
            />
          </div>

          <div className="col-md-3 mb-3">
            <input
              type="text"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              className="form-control"
              placeholder="Specialization"
            />
          </div>

          <div className="col-md-2 mb-3">
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="form-control"
              placeholder="Experience"
            />
          </div>

          <div className="col-md-4 mb-3">
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="form-control"
              placeholder="Contact Number"
            />
          </div>

        </div>

        <button
          className="btn btn-primary"
          onClick={addDoctor}
        >
          Add Doctor
        </button>

      </div>

      <div className="card p-4">

        <h4 className="mb-3">
          Doctor Records
        </h4>

        <table className="table table-hover">

          <thead className="table-primary">

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Contact</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {doctors.map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td>{doctor.name}</td>
                <td>{doctor.specialization}</td>
                <td>{doctor.experience} Years</td>
                <td>{doctor.contact}</td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteDoctor(doctor.id)
                    }
                  >
                    Delete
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

export default Doctors;