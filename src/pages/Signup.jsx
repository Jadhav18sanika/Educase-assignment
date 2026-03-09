import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  return (
    <div>

      <h2>Create your PopX account</h2>

      <input placeholder="Full Name" />
      <input placeholder="Phone number" />
      <input placeholder="Email address" />
      <input placeholder="Password" />
      <input placeholder="Company name" />

      <p>Are you an Agency?</p>

      <div className="radio-group">
        <label className="radio-option">
          <input type="radio" name="agency" />
          Yes
        </label>

        <label className="radio-option">
          <input type="radio" name="agency" />
          No
        </label>
      </div>

      <button onClick={() => navigate("/profile")}>
        Create Account
      </button>

    </div>
  );
}

export default Signup;