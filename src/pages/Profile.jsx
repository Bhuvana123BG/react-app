import { Navigate, useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

export default function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const isLoggedIn =
    localStorage.getItem("isLoggedIn");

  if (!user || isLoggedIn !== "true") {
    return <Navigate to="/" />;
  }

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    user.name
  )}&background=6C25FF&color=fff&size=128`;

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <MobileLayout>
      <div className="bg-white p-5 text-lg font-semibold">
        Account Settings
      </div>

      <div className="p-5">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={avatarUrl}
              alt="Profile"
              className="w-20 h-20 rounded-full border"
            />

            <div className="absolute bottom-0 right-0 bg-[#6C25FF] w-6 h-6 rounded-full flex items-center justify-center text-white text-xs">
              📷
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#1D2226]">
              {user.name}
            </h3>

            <p className="text-sm text-gray-600">
              {user.email}
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm text-[#1D2226] leading-6">
          Lorem Ipsum Dolor Sit Amet,
          Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor
          Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam.
        </p>

        <div className="border-b border-dashed border-gray-300 mt-8"></div>

        <button
          onClick={handleLogout}
          className="w-full mt-8 bg-[#6C25FF] text-white py-3 rounded-md font-semibold"
        >
          Logout
        </button>
      </div>
    </MobileLayout>
  );
}