import { SignInButton } from "@clerk/react";
import "./Form.css";

function SignInPrompt() {
  return (
    <div className="sign-in-prompt">
      <h2>Login Required</h2>
      <p>
        Please{" "}
        <SignInButton mode="modal">
          <button type="button" className="sign-in-link">
            log in
          </button>
        </SignInButton>{" "}
        to add a new entry.
      </p>
    </div>
  );
}

export default SignInPrompt;