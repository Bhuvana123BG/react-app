import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";
import InputField from "../components/InputField";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    const err = {};
  
    if (!email.trim()) {
      err.email = "Email is required";
    }
  
    if (!password.trim()) {
      err.password = "Password is required";
    }
  
    const users =
      JSON.parse(localStorage.getItem("users")) || [];
  
    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );
  
    if (!foundUser) {
      err.login = "Invalid email or password";
    }
  
    setErrors(err);
  
    if (Object.keys(err).length === 0) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify(foundUser)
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

        <h1 className="text-3xl font-bold text-[#1D2226]">
          Signin to your
          <br />
          PopX account
        </h1>

        <p className="text-gray-500 mt-3 mb-8">
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <InputField
          label="Email Address*"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />

        <InputField
          label="Password*"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />

        {errors.login && (
          <p className="text-red-500 text-sm mb-3">
            {errors.login}
          </p>
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-[#6C25FF] text-white py-3 rounded-md font-semibold"
        >
          Login
        </button>
      </div>
    </MobileLayout>
  );
}