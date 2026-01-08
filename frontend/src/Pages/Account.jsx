import React, { useState, useEffect } from "react";
import { useNavigate , useLocation} from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function Account() {

  
  const navigate = useNavigate();
  // check local storage for token
  const token = localStorage.getItem("token");
  if (token) {
    window.location.href = "/dashboard";
  
  }
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // ✅ Check query param and set form type
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get("type");
    if (type === "register") {
      setIsLogin(false);
    } else {
      setIsLogin(true);
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (isLogin) {
        // Login API call
        const response = await fetch("http://localhost:5050/api/user/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });

        const data = await response.json();

        if (data.success) {
          showMessage("Login successful!", "success");
          // Store token in localStorage
          localStorage.setItem("token", data.token);
          // Reset form
          setFormData({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
          });
          // Redirect or do something after successful login
         
        } else {
          showMessage(data.message || "Login failed", "error");
        }
      } else {
        // Register validation
        if (formData.password !== formData.confirmPassword) {
          showMessage("Password and Confirm Password do not match.", "error");
          setLoading(false);
          return;
        }
        
        // Register API call
        const response = await fetch("http://localhost:5050/api/user/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: formData.email,
            password: formData.password,
          }),
        });

        const data = await response.json();

        if (data.success) {
          showMessage("Registration successful! Please login.", "success");
          // Reset form
          setFormData({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
          });
          // Switch to login form after successful registration
          setIsLogin(true);
        } else {
          showMessage(data.message || data.error || "Registration failed", "error");
        }
      }
    } catch (error) {
      console.error("API Error:", error);
      showMessage("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <section
        className="inner_page_head d-flex align-items-center"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #c7c2c3ff, #c4c3c3ff)",
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-5">
              <div
                className="p-4 shadow-lg"
                style={{
                  borderRadius: "15px",
                  background: "#fcfcfcff",
                }}
              >
                {/* 🔥 Heading changes with URL */}
                <h3 className="text-center mb-4 fw-bold text-dark">
                  {isLogin ? "Login" : "Register"}
                </h3>

                {/* Message Alert */}
                {message && (
                  <div
                    className={`alert ${
                      messageType === "success" ? "alert-success" : "alert-danger"
                    } alert-dismissible fade show`}
                    role="alert"
                  >
                    {message}
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setMessage("")}
                    ></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {!isLogin && (
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <input
                          type="text"
                          name="firstName"
                          className="form-control bg-white"
                          placeholder="First name"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          style={{ color: "#000000" }}
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <input
                          type="text"
                          name="lastName"
                          className="form-control bg-white"
                          placeholder="Last name"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          style={{ color: "#000000" }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="mb-3">
                    <input
                      type="email"
                      name="email"
                      className="form-control bg-white"
                      placeholder="example@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{ color: "#000000" }}
                    />
                  </div>

                  <div className="mb-1">
                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        className="form-control bg-white"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        style={{ color: "#000000", textTransform: "none" }}
                        autoCapitalize="off"
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password only for register */}
                  {!isLogin && (
                    <div className="mb-3 mt-2">
                      <div className="input-group">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="confirmPassword"
                          className="form-control bg-white"
                          placeholder="Confirm password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required
                          style={{ color: "#000000", textTransform: "none" }}
                          autoCapitalize="off"
                        />
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? "Hide" : "Show"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Forgot Password Link */}
                  {isLogin && (
                    <div className="text-end mb-3">
                      <a
                        href="#"
                        className="small text-primary text-decoration-none"
                      >
                        Forgot Password?
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn w-100 fw-bold text-white"
                    disabled={loading}
                    style={{
                      borderRadius: "8px",
                      background: "linear-gradient(90deg, #0a0a0aff, #161414ff)",
                      opacity: loading ? 0.6 : 1,
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        {isLogin ? "Logging in..." : "Registering..."}
                      </>
                    ) : (
                      isLogin ? "Login" : "Register"
                    )}
                  </button>
                </form>

                <div className="text-center mt-3">
                  <p className="mb-1 small text-muted">
                    {isLogin
                      ? "Don't have an account?"
                      : "Already have an account?"}
                  </p>
                  <button
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setMessage(""); // Clear messages when switching forms
                    }}
                    className="btn btn-outline-primary btn-sm px-4"
                    disabled={loading}
                    style={{
                      borderRadius: "8px",
                      background: "#fff",
                      color: "#000000"
                    }}
                  >
                    {isLogin ? "Register" : "Login"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Account;