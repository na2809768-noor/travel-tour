import "./SignUpStyles.css";

function SignUpForm() {
  return (
    <div className="signup-container">
      <form className="signup-form">
        <h1>Create Account</h1>
        <p>Join Trippy and start your journey!</p>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Create password"
          required
        />

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm password"
          required
        />

        <button type="submit">Create Account</button>

        <p className="signin-text">
          Already have an account? <a href="#signin">Sign In</a>
        </p>
      </form>
    </div>
  );
}

export default SignUpForm;