import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Login</h1>

      <p>Enter your login details</p>

      <label>Username</label>
      <br />
      <input
        type="text"
        placeholder="Enter username"
      />

      <br />
      <br />

      <label>Password</label>
      <br />
      <input
        type="password"
        placeholder="Enter password"
      />

      <br />
      <br />

      <button onClick={() => navigate("/dashboard")}>
        Login
      </button>

      <br />
      <br />

      <button onClick={() => navigate("/signup")}>
        New User? Sign Up
      </button>
    </div>
  );
}

export default Login;