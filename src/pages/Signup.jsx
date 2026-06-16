import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";
import InputField from "../components/InputField";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    const err = {};
  
    if (!form.name.trim()) {
      err.name = "Full Name is required";
    }
  
    if (!form.phone.trim()) {
      err.phone = "Phone Number is required";
    }
  
    if (!form.email.trim()) {
      err.email = "Email is required";
    }
  
    if (!form.password.trim()) {
      err.password = "Password is required";
    }
  
    const users =
      JSON.parse(localStorage.getItem("users")) || [];
  
    const emailExists = users.some(
      (user) =>
        user.email.toLowerCase() ===
        form.email.toLowerCase()
    );
  
    if (emailExists) {
      err.email = "Email already registered";
    }
  
    setErrors(err);
  
    if (Object.keys(err).length === 0) {
      users.push(form);
  
      localStorage.setItem(
        "users",
        JSON.stringify(users)
      );
  
      localStorage.setItem(
        "currentUser",
        JSON.stringify(form)
      );
  
      localStorage.setItem(
        "isLoggedIn",
        "true"
      );
  
      navigate("/profile");
    }
  };

  return (
    <MobileLayout>
      <div className="p-6">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl mb-5"
        >
          ←
        </button>

        <h1 className="text-3xl font-bold text-[#1D2226] mb-8">
          Create your
          <br />
          PopX account
        </h1>

        <InputField
          label="Full Name*"
          value={form.name}
          error={errors.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <InputField
          label="Phone Number*"
          value={form.phone}
          error={errors.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value,
            })
          }
        />

        <InputField
          label="Email Address*"
          type="email"
          value={form.email}
          error={errors.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <InputField
          label="Password*"
          type="password"
          value={form.password}
          error={errors.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <InputField
          label="Company Name"
          value={form.company}
          onChange={(e) =>
            setForm({
              ...form,
              company: e.target.value,
            })
          }
        />

        <div className="mb-8">
          <p className="mb-3 text-sm font-medium">
            Are you an Agency?*
          </p>

          <div className="flex gap-6">
            <label className="flex items-center">
              <input
                type="radio"
                name="agency"
                checked={form.agency === "Yes"}
                onChange={() =>
                  setForm({
                    ...form,
                    agency: "Yes",
                  })
                }
              />
              <span className="ml-2">Yes</span>
            </label>

            <label className="flex items-center">
              <input
                type="radio"
                name="agency"
                checked={form.agency === "No"}
                onChange={() =>
                  setForm({
                    ...form,
                    agency: "No",
                  })
                }
              />
              <span className="ml-2">No</span>
            </label>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[#6C25FF] text-white py-3 rounded-md font-semibold"
        >
          Create Account
        </button>
      </div>
    </MobileLayout>
  );
}