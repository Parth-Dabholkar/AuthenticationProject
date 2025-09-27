import { useState } from "react";
import axios from "axios";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsloading] = useState(false);
  const [submitting, isSubmitted] = useState(false);
  const [responses, storeResponse] = useState({
    message: "",
    name: "",
  });
  const [authError, setAuthError] = useState(false);

  function inputHandler(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function submitHandler(e) {
    e.preventDefault();
    setIsloading(true);
    setAuthError(false);
    try {
      const response = await axios.post(
        "http://localhost:6363/user-login",
        formData
      );
      storeResponse({
        message: response.data.message,
        name: response.data.name,
      });
      setFormData({
        email: "",
        password: "",
      });
      isSubmitted(true);
      // console.log(response.data)
    } catch (err) {
      console.log("Error Occured!!", err);
      setAuthError(true);
    } finally {
      setIsloading(false);
    }
  }

  function resetResponse() {
    storeResponse({
      message: "",
      name: "",
    });
    isSubmitted(false);
  }

  const isValidForm = formData.email && formData.password;

  return (
    <>
      <div className="container">
        {submitting ? (
          <>
            <div
              className="alert alert-success alert-dismissible fade show"
              role="alert"
            >
              <strong>Welcome {responses.name}!!</strong> {responses.message}!
              Redirecting to the home page.
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="alert"
                aria-label="Close"
                onClick={resetResponse}
              ></button>
            </div>
          </>
        ) : (
          <></>
        )}
        {authError ? (
          <div
            className="alert alert-danger alert-dismissible fade show"
            role="alert"
          >
            <strong>Authentication Failed!</strong> Invalid credentials. Please
            try again.
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="alert"
              aria-label="Close"
              onClick={() => setAuthError(false)}
            ></button>
          </div>
        ) : null}
        <div className="header mb-4 border-bottom">
          <h1 className="text-center mb-2">Log-In</h1>
          <p className="text-center">Sign-in with your Account!!</p>
        </div>
        <form className="border rounded p-5" onSubmit={submitHandler}>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              placeholder="Your email here.."
              name="email"
              value={formData.email}
              onChange={inputHandler}
              required
            />
            <div id="emailHelp" className="form-text">
              Enter valid email address.
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="exampleInputPassword1"
              placeholder="Your password here.."
              name="password"
              value={formData.password}
              onChange={inputHandler}
              required
            />
            <div id="emailHelp" className="form-text">
              Enter valid password.
            </div>
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isValidForm || isLoading}
          >
            {isLoading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm"
                  aria-hidden="true"
                ></span>
                <span role="status"> Authenticating...</span>
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </>
  );
}
