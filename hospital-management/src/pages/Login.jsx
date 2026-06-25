import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const login = () => {

    if (
      user === "admin" &&
      pass === "12345"
    ) {
      navigate("/dashboard");
    } else {
      alert("Invalid Login");
    }

  };

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#e0f2fe,#dbeafe)",
      }}
    >
      <div className="row vh-100">

        <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">

          <h1
            style={{
              fontSize: "60px",
              color: "#2563eb",
            }}
          >
            🏥 MediCare
          </h1>

          <h4>
            Hospital Management System
          </h4>

        </div>

        <div className="col-md-6 d-flex justify-content-center align-items-center">

          <div
            className="card p-5"
            style={{
              width: "420px",
            }}
          >

            <h2 className="text-center mb-4">
              Admin Login
            </h2>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="User ID"
              onChange={(e) =>
                setUser(e.target.value)
              }
            />

            <input
              type="password"
              className="form-control mb-4"
              placeholder="Password"
              onChange={(e) =>
                setPass(e.target.value)
              }
            />

            <button
              className="btn btn-primary"
              onClick={login}
            >
              Login
            </button>

            <div className="text-center mt-4">

              <small>
                User ID : admin
              </small>

              <br />

              <small>
                Password : 12345
              </small>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Login;