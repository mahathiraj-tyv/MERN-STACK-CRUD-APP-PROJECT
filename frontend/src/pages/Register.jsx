import { useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    aadhaar: "",
    pan: "",
    address: ""
  });

  const validateField = (name, value) => {
    switch (name) {
      case "aadhaar":
        if (!/^\d{12}$/.test(value)) {
          toast.error("Aadhaar must be 12 digits");
          return false;
        }
        break;

      case "pan":
        if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)) {
          toast.error("Invalid PAN format (ABCDE1234F)");
          return false;
        }
        break;

      case "phone":
        if (!/^\d{10}$/.test(value)) {
          toast.error("Phone must be 10 digits");
          return false;
        }
        break;

      default:
        return true;
    }
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "pan" ? value.toUpperCase() : value
    });
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields before submit
    for (let key in form) {
      if (!validateField(key, form[key])) {
        return;
      }
    }

    try {
      await API.post("/auth/register", form);
      toast.success("Registration Submitted, wait for Admin approval");
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Customer Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <input
          className="form-control mb-2"
          name="aadhaar"
          placeholder="Aadhaar Number"
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <input
          className="form-control mb-2"
          name="pan"
          placeholder="PAN Card Number"
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}

export default Register;