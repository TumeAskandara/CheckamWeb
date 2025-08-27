import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import InputField from "../components/InputField";
import "../styles/SignUpForm.css";
import Services from "../services/service";

const Signup = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    document.body.classList.add("auth-body");
    return () => {
      document.body.classList.remove("auth-body");
    };
  }, []);

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState("user"); // Default role
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [autoLogin, setAutoLogin] = useState(true);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // Validate inputs
    if (!firstName || !lastName || !email || !password) {
      setError("All fields are required");
      setLoading(false);
      return;
    }

    // Prepare request payload according to API schema
    const userData = {
      firstname: firstName,
      lastname: lastName,
      email: email,
      password: password,
      role: role
    };

    try {
      // Call API for registration
      const response = await Services("AP", "/api/v1/auth/register", "POST", userData);
      
      console.log("Registration response:", response);
      
      if (response.status >= 200 && response.status < 300) {
        setSuccess("Registration successful!");
        
        // If the registration API returns auth token and user data, we can auto login
        if (autoLogin && response.body.token) {
          // Store authentication data in Redux
          dispatch(loginSuccess({
            token: response.body.token,
            email: email,
            userId: response.body.userId || response.body.user?.id,
            firstName: firstName,
            lastName: lastName,
            role: role
          }));
          
          // Legacy localStorage storage (can be removed once redux is fully implemented)
          localStorage.setItem("authToken", response.body.token);
          
          // Redirect to dashboard after successful registration and auto-login
          setTimeout(() => {
            window.location.href = "/dashboard";
          }, 2000);
        } else {
          // Redirect to login page if no auto-login
          setTimeout(() => {
            window.location.href = "/login";
          }, 2000);
        }
      } else {
        setError(response.body.message || "Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError("An error occurred during registration. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <h2>Sign-Up</h2>
      <p>Link up with local businesses</p>
      <p>
        By proceeding, you agree to the <a href="#">terms</a> and{" "}
        <a href="#">conditions</a>.
      </p>

      {/* Display error message if any */}
      {error && <div className="error-message">{error}</div>}
      
      {/* Display success message if any */}
      {success && <div className="success-message">{success}</div>}

      {/* Signup Form */}
      <form onSubmit={handleSubmit}>
        <InputField
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        <InputField
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        <InputField
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Role Selection */}
        <div className="role-selection">
          <label className="role-label">Select your role:</label>
          <div className="role-options">
            <label className="role-option">
              <input
                type="radio"
                name="role"
                value="user"
                checked={role === "user"}
                onChange={() => setRole("user")}
              />
              Customer
            </label>
            <label className="role-option">
              <input
                type="radio"
                name="role"
                value="CUSTOMER"
                checked={role === "CUSTOMER"}
                onChange={() => setRole("CUSTOMER")}
              />
              Business_Owner
            </label>
            <label className="role-option">
              <input
                type="radio"
                name="role"
                value="admin"
                checked={role === "admin"}
                onChange={() => setRole("admin")}
              />
              Administrator
            </label>
          </div>
        </div>

        <button 
          type="submit" 
          className="submit-button" 
          disabled={loading}
        >
          {loading ? "Processing..." : "Sign Up"}
        </button>
      </form>
      
      {/* Already have an account? */}
      <p>Already have an account? <a href="/login">Log-In</a></p>
    </div>
  );
};

export default Signup;