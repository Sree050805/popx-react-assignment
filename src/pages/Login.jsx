import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginData({
      ...loginData,
      [name]: value,
    });

    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      setError("Please enter email and password.");
      return;
    }

    if (!loginData.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("popxUser"));

    if (savedUser) {
      localStorage.setItem(
        "popxUser",
        JSON.stringify({
          ...savedUser,
          email: loginData.email,
        })
      );
    } else {
      localStorage.setItem(
        "popxUser",
        JSON.stringify({
          fullName: "Marry Doe",
          email: loginData.email,
        })
      );
    }

    navigate("/profile");
  };

  const isDisabled = loginData.email === "" || loginData.password === "";

  return (
    <div className="screen login-screen">
      <h1 className="page-title">Signin to your PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form onSubmit={handleLogin} className="form">
        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={loginData.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={loginData.password}
            onChange={handleChange}
          />
        </div>

        {error && <p className="error-text">{error}</p>}

        <button
          className={isDisabled ? "disabled-btn" : "primary-btn"}
          type="submit"
          disabled={isDisabled}
        >
          Login
        </button>

        <p className="bottom-link">
          New to PopX? <Link to="/signup">Create Account</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;