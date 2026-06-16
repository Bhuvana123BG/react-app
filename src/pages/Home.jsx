import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

export default function Home() {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="h-screen flex flex-col justify-end p-6">
        <h1 className="text-4xl font-bold text-[#1D2226]">
          Welcome to PopX
        </h1>

        <p className="text-gray-500 mt-3">
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <button
          onClick={() => navigate("/signup")}
          className="bg-[#6C25FF] text-white py-3 rounded-md mt-8 font-semibold"
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          className="bg-[#CEBAFB] py-3 rounded-md mt-3 font-semibold"
        >
          Already Registered? Login
        </button>
      </div>
    </MobileLayout>
  );
}