import "./login.css";
import axios from "axios";
import { useState, useContext } from "react";
import { ChatContext } from "../chatContext.jsx";

function Login() {
  // from context
  const { setAuth } = useContext(ChatContext);
  // toggle login/register
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  // error in response
  const [error, setError] = useState("");

  // get formdata
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // initiate login/register
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const url = isLogin
        ? "http://localhost:8000/api/login"
        : "http://localhost:8000/api/register";

      const payload = isLogin
        ? {
            email: formData.email,
            password: formData.password,
          }
        : formData;

      const response = await axios.post(url, payload);

      if (isLogin) {
        setAuth(true);
      } else {
        setIsLogin(true);
        setFormData({
          username: "",
          email: "",
          password: "",
        });
      }
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="loginPage">
      <div className="loginCard">
        <img src="src/assets/logo.png" alt="logo" className="loginLogo" />

        <h1>{isLogin ? "Welcome back" : "Create account"}</h1>
        <p className="loginSubtitle">
          {isLogin
            ? "Log in to continue chatting"
            : "Register to start using MyGPT"}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {error && <p className="errorText">{error}</p>}

          <button className="loginBtn" type="submit">
            {isLogin ? "Log in" : "Register"}
          </button>
        </form>

        {/* toggle between login card/ register card layout */}

        <p className="switchText">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Register" : " Log in"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
