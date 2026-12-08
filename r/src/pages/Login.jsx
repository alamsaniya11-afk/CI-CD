
import { useState } from "react";

import {
  signInWithPopup,
  getAdditionalUserInfo,
  signOut
} from "firebase/auth";

import {
  auth,
  googleProvider
} from "../Firebase/firebase";

function Login() {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError("");
      setMessage("");

      const result = await signInWithPopup(
        auth,
        googleProvider
      );

      const userData = result.user;

      const additionalInfo = getAdditionalUserInfo(result);

      setUser(userData);

      if (additionalInfo?.isNewUser) {
        setMessage("Account created successfully!");
      } else {
        setMessage("Login successful!");
      }

      console.log("Name:", userData.displayName);
      console.log("Email:", userData.email);
      console.log("Photo:", userData.photoURL);
      console.log("UID:", userData.uid);

    } catch (err) {
      console.error(err);
      setError(err.message);

    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setMessage("Logged out successfully!");
      setError("");

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-logo">
          <span>R</span>
        </div>

        {!user ? (

          <>
            <h1>Welcome Back</h1>

            <p className="login-subtitle">
              Sign up or login to continue your learning journey
            </p>

            <button
              className="google-login-btn"
              onClick={handleGoogleLogin}
              disabled={loading}
            >

              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
                alt="Google Logo"
              />

              {loading
                ? "Please wait..."
                : "Sign Up / Login with Google"}

            </button>
          </>

        ) : (

          <>

            <h1>Welcome!</h1>

            {user.photoURL && (
              <img
                src={user.photoURL}
                alt="Profile"
                className="profile-image"
              />
            )}

            <h2>{user.displayName}</h2>

            <p>{user.email}</p>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

          </>

        )}

        {message && (
          <p className="login-success">{message}</p>
        )}

        {error && (
          <p className="login-error">{error}</p>
        )}

        <div className="login-footer">
          Secure authentication powered by Firebase
        </div>

      </div>

    </div>
  );
}

export default Login;
