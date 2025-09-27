import { useState } from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom"

export default function SignupPage() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [submit, isSubmitted] = useState(false);
  const [serverFailure, isServerFailure] = useState(false);
  const [isLoading, setIsloading] = useState(false);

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

    try {
      await axios.post("http://localhost:6363/user-signup", formData);
      setFormData({
        name: "",
        email: "",
        password: "",
      });
      isSubmitted(true);
      setTimeout(() => navigate('/login'),3000)
    } catch (err) {
      console.log("Error Occured!! Try again later!!");
      isServerFailure(true);
    } finally {
      setIsloading(false);
    }
  }

  const isValid = formData.name && formData.email && formData.password;

  return (
    <div className="container">
      {submit ? (
        <>
          <div
            className="alert alert-success alert-dismissible fade show"
            role="alert"
          >
            <strong>Submitted!!</strong> Your account was created successfully!!
            Redirecting to the login page.
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="alert"
              aria-label="Close"
            ></button>
          </div>
        </>
      ) : (
        <></>
      )}
      {serverFailure ? (
        <>
          <div
            className="alert alert-danger alert-dismissible fade show"
            role="alert"
          >
            <strong>Server Issue!!</strong> Try again later 😢!!
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="alert"
              aria-label="Close"
              onClick={() => isServerFailure(false)}
            ></button>
          </div>
        </>
      ) : (
        <></>
      )}
      <div className="header mb-4 border-bottom">
        <h1 className="text-center mb-2">Sign-Up</h1>
        <p className="text-center">Let's Create a new Account!!</p>
      </div>
      <form className="border rounded p-5" onSubmit={submitHandler}>
        <div className="mb-3">
          <label htmlFor="exampleInputName" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleInputName"
            placeholder="Enter your name here..."
            required
            name="name"
            value={formData.name}
            onChange={inputHandler}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            placeholder="Enter your email here..."
            name="email"
            value={formData.email}
            onChange={inputHandler}
            required
          />
          <div id="emailHelp" className="form-text">
            We'll never share your email with anyone else.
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
            placeholder="Enter your password here..."
            name="password"
            value={formData.password}
            onChange={inputHandler}
            required
          />
          <div id="emailHelp" className="form-text">
            Your password is encrypted. No one can access it.
          </div>
        </div>
        <button
          type="submit"
          className="btn btn-success"
          disabled={!isValid || isLoading}
        >
          {isLoading ? (
            <>
              <span
                className="spinner-border spinner-border-sm"
                aria-hidden="true"
              ></span>
              <span role="status">  Submitting...</span>
            </>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </div>
  );
}
