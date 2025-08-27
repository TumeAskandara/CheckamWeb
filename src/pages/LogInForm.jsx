import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import InputField from "../components/InputField";
import "../styles/AuthForm.css";
import Services from "../services/service";

const LoginForm = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    document.body.classList.add("auth-body");
    return () => {
      document.body.classList.remove("auth-body");
    };
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError(""); // Clear any previous errors
    setLoading(true);

    try {
      // Call authenticate API endpoint
      const loginData = {
        email,
        password
      };
      
      const response = await Services("AP", "/api/v1/auth/authenticate", "POST", loginData);
     
      console.log("Authentication response:", response);
      console.log("API Response:", response.body)
     
      if (response.status >= 200 && response.status < 300) {
        // Handle successful login
        setSuccess("Login successful!");
       ;

        
        // Extract user data from response
        const userData = response.body.user || {};
        const token = response.body.token;
        
        // Dispatch Redux action to update global state
        dispatch(loginSuccess({
          token: response.body.token,
          email: response.body.email,
          userId: response.body.userId,
          firstName: response.body.firstName,
          lastName: response.body.lastName,
          role: response.body.roles[0],  // Assuming roles is an array
        }));
       
        // Legacy localStorage (can be removed once redux is fully implemented)
        localStorage.setItem("authToken", token);
        
        // Redirect to dashboard or home page
        setTimeout(() => {
          window.location.href = "/BusinessManagementPage";
        }, 1000);
      } else {
        // Handle login failure
        setError(response.body.message || "Invalid email or password. Please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("An error occurred during login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form">
      <h2>Welcome Back!</h2>
      <p>Login to continue using Checkam</p>
     
      {/* Display Error Message */}
      {error && <div className="error-message">{error}</div>}
     
      {/* Display Success Message */}
      {success && <div className="success-message">{success}</div>}
      
      {/* Login Form */}
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <InputField
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
        </div>
       
        <div className="input-group">
          <InputField
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
        </div>
       
        <div className="auth-link">
          <a href="/forgot-password">Forgot Password?</a>
        </div>
        
        <button
          type="submit"
          className="auth-button"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>
     
      {/* Sign Up Link */}
      <div className="auth-link">
        <p>New to Checkam? <a href="/signup">Create an Account</a></p>
      </div>
    </div>
  );
};

export default LoginForm;