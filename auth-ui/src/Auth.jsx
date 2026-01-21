import { useState } from "react";
import "./Auth.css";

export default function Auth() {
  const [page, setPage] = useState("login"); // login | register | success

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [register, setRegister] = useState({
    email: "",
    password: "",
    confirm: "",
    firstName: "",
    lastName: "",
    gender: "",
    country: "",
    terms: false,
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (!login.email || !login.password) return;
    setPage("register");
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (
      !register.email ||
      !register.password ||
      register.password !== register.confirm ||
      !register.firstName ||
      !register.lastName ||
      !register.gender ||
      !register.country ||
      !register.terms
    ) {
      return;
    }

    setPage("success");
  };

  return (
    <div className="container">
      {/* LOGIN */}
      {page === "login" && (
        <div className="form-container">
          <h1>Login</h1>

          <form onSubmit={handleLogin}>
            <input
              className="input-field"
              placeholder="Email"
              onChange={(e) =>
                setLogin({ ...login, email: e.target.value })
              }
            />

            <input
              type="password"
              className="input-field"
              placeholder="Password"
              onChange={(e) =>
                setLogin({ ...login, password: e.target.value })
              }
            />

            <button className="btn btn-login">LOGIN</button>

            <p className="toggle-form">
              Don’t have an account?
              <span onClick={() => setPage("register")}> Register</span>
            </p>
          </form>
        </div>
      )}

      {/* REGISTER */}
      {page === "register" && (
        <div className="form-container">
          <h1>Register</h1>

          <form onSubmit={handleRegister}>
            <input
              className="input-field"
              placeholder="Email"
              onChange={(e) =>
                setRegister({ ...register, email: e.target.value })
              }
            />

            <input
              type="password"
              className="input-field"
              placeholder="Password"
              onChange={(e) =>
                setRegister({ ...register, password: e.target.value })
              }
            />

            <input
              type="password"
              className="input-field"
              placeholder="Confirm Password"
              onChange={(e) =>
                setRegister({ ...register, confirm: e.target.value })
              }
            />

            <div className="name-group">
              <input
                className="input-field"
                placeholder="First Name"
                onChange={(e) =>
                  setRegister({
                    ...register,
                    firstName: e.target.value,
                  })
                }
              />

              <input
                className="input-field"
                placeholder="Last Name"
                onChange={(e) =>
                  setRegister({
                    ...register,
                    lastName: e.target.value,
                  })
                }
              />
            </div>

            <div className="gender-group">
              <label>
                <input
                  type="radio"
                  name="gender"
                  onChange={() =>
                    setRegister({ ...register, gender: "male" })
                  }
                />{" "}
                Male
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  onChange={() =>
                    setRegister({ ...register, gender: "female" })
                  }
                />{" "}
                Female
              </label>
            </div>

            <select
              onChange={(e) =>
                setRegister({
                  ...register,
                  country: e.target.value,
                })
              }
            >
              <option value="">Select Country</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
            </select>

            <label className="checkbox">
              <input
                type="checkbox"
                onChange={(e) =>
                  setRegister({
                    ...register,
                    terms: e.target.checked,
                  })
                }
              />{" "}
              Accept Terms
            </label>

            <button className="btn btn-register">Register</button>

            <p className="toggle-form">
              Already have an account?
              <span onClick={() => setPage("login")}> Login</span>
            </p>
          </form>
        </div>
      )}

      {/* SUCCESS POPUP */}
      {page === "success" && (
        <div className="popup-overlay">
          <div className="popup-card">
            <div className="checkmark-circle">✔</div>
            <h2>Registration Successful!</h2>

            <button
              className="btn btn-login"
              onClick={() => setPage("login")}
            >
              Back to Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
}