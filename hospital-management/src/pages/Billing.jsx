import { useState } from "react";

function Billing() {
  const [bills, setBills] = useState([
    {
      id: 1,
      patient: "Arun Kumar",
      treatment: "General Checkup",
      amount: 1500,
      status: "Paid",
    },
  ]);

  const [formData, setFormData] = useState({
    patient: "",
    treatment: "",
    amount: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addBill = () => {
    if (
      !formData.patient ||
      !formData.treatment ||
      !formData.amount
    ) {
      alert("Please fill all fields");
      return;
    }

    const newBill = {
      id: bills.length + 1,
      ...formData,
    };

    setBills([...bills, newBill]);

    setFormData({
      patient: "",
      treatment: "",
      amount: "",
      status: "Pending",
    });
  };

  const deleteBill = (id) => {
    setBills(
      bills.filter((bill) => bill.id !== id)
    );
  };

  const totalRevenue = bills.reduce(
    (total, bill) =>
      total + Number(bill.amount),
    0
  );

  return (
    <div
      className="container-fluid p-5"
      style={{
        minHeight: "100vh",
        background: "#f8fbff",
      }}
    >
      <h1 className="fw-bold text-primary mb-4">
        💳 Billing Management
      </h1>

      <div className="row mb-4">

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h2 className="text-success">
              ₹{totalRevenue}
            </h2>
            <h5>Total Revenue</h5>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h2 className="text-primary">
              {bills.length}
            </h2>
            <h5>Total Bills</h5>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h2 className="text-warning">
              {
                bills.filter(
                  (bill) =>
                    bill.status === "Pending"
                ).length
              }
            </h2>
            <h5>Pending Bills</h5>
          </div>
        </div>

      </div>

      <div className="card p-4 mb-4">

        <h4 className="mb-3">
          Generate Bill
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
              name="treatment"
              value={formData.treatment}
              onChange={handleChange}
              className="form-control"
              placeholder="Treatment"
            />
          </div>

          <div className="col-md-3 mb-3">
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className="form-control"
              placeholder="Amount"
            />
          </div>

          <div className="col-md-3 mb-3">
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-select"
            >
              <option>Pending</option>
              <option>Paid</option>
            </select>
          </div>

        </div>

        <button
          className="btn btn-primary"
          onClick={addBill}
        >
          Generate Bill
        </button>

      </div>

      <div className="card p-4">

        <h4 className="mb-3">
          Billing Records
        </h4>

        <table className="table table-hover">

          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Treatment</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {bills.map((bill) => (
              <tr key={bill.id}>
                <td>{bill.id}</td>
                <td>{bill.patient}</td>
                <td>{bill.treatment}</td>
                <td>₹{bill.amount}</td>
                <td>
                  <span
                    className={
                      bill.status === "Paid"
                        ? "badge bg-success"
                        : "badge bg-warning text-dark"
                    }
                  >
                    {bill.status}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteBill(bill.id)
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

export default Billing;