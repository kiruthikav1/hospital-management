import { useState } from "react";

function Patients() {
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      age: 25,
      gender: "Male",
      disease: "Fever",
    },
    {
      id: 2,
      name: "Priya Sharma",
      age: 32,
      gender: "Female",
      disease: "Diabetes",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    disease: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addPatient = () => {
    if (
      !formData.name ||
      !formData.age ||
      !formData.gender ||
      !formData.disease
    ) {
      alert("Please fill all fields");
      return;
    }

    const newPatient = {
      id: patients.length + 1,
      ...formData,
    };

    setPatients([...patients, newPatient]);

    setFormData({
      name: "",
      age: "",
      gender: "",
      disease: "",
    });
  };

  const deletePatient = (id) => {
    setPatients(
      patients.filter((patient) => patient.id !== id)
    );
  };

  return (
    <div
      className="container-fluid p-5"
      style={{
        background: "#f8fbff",
        minHeight: "100vh",
      }}
    >
      <h1 className="fw-bold text-primary mb-4">
        👨‍⚕️ Patient Management
      </h1>

      <div className="card p-4 mb-4">

        <h4 className="mb-3">
          Add New Patient
        </h4>

        <div className="row">

          <div className="col-md-3 mb-3">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Patient Name"
            />
          </div>

          <div className="col-md-2 mb-3">
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="form-control"
              placeholder="Age"
            />
          </div>

          <div className="col-md-3 mb-3">
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">
                Select Gender
              </option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <input
              type="text"
              name="disease"
              value={formData.disease}
              onChange={handleChange}
              className="form-control"
              placeholder="Disease"
            />
          </div>

        </div>

        <button
          className="btn btn-primary"
          onClick={addPatient}
        >
          Add Patient
        </button>

      </div>

      <div className="card p-4">

        <h4 className="mb-3">
          Patient Records
        </h4>

        <table className="table table-hover">

          <thead className="table-primary">

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Disease</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.disease}</td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deletePatient(patient.id)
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

export default Patients;