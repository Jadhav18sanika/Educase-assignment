import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div>

      <h2>Signin to your PopX account</h2>

      <input type="email" placeholder="Enter email address" />
      <input type="password" placeholder="Enter password" />

      <button onClick={() => navigate("/profile")}>
        Login
      </button>

    </div>
  );
}

export default Login;