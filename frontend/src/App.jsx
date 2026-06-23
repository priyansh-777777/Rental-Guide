import { useState } from "react";
import "./App.css";
import MapPage from "./MapPage";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [currentPage, setCurrentPage] = useState("login");
  const [location, setLocation] = useState(null);
function getLocation() {
  setLocation({
    lat: 28.6139,
    lon: 77.2090,
  });
}
  function handleSignIn() {
    if (!isLogin && name === "") {
      setError("Please enter your name");
      return;
    }

    if (email === "" || password === "") {
      setError("Please fill all fields");
      return;
    }

    setError("");

    if (isLogin) {
      setCurrentPage("home");
    } else {
      alert("Account Created");
    }
  }
  if (location) {
  return <MapPage location={location} />;
}

  if (currentPage === "home") {
    return (
      <div className="app">
        <div className="hero">
          <h1>Rental Guide</h1>

          <p>Welcome {name || email}</p>

          <button className="signin-btn" onClick={getLocation}>
            Find Nearby Rentals
          </button>
          {
  location && (
    <p>
      Latitude: {location.lat}
      <br />
      Longitude: {location.lon}
    </p>
  )
}
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="hero">
        <h1>Rental Guide</h1>

        <p>Your Tour Partner</p>

        <div className="login-card">
          <h2>
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>

          {!isLogin && (
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button
            className="signin-btn"
            onClick={handleSignIn}
          >
            {isLogin ? "Sign In" : "Sign Up"}
          </button>

          <span className="signup-text">
            {isLogin
              ? "Don't have an account? "
              : "Already have an account? "}

            <strong
              onClick={() => setIsLogin(!isLogin)}
              style={{ cursor: "pointer" }}
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;