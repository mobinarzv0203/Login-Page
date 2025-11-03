import { removeAuth } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeAuth();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">
        Welcome
      </h2>
      <button onClick={handleLogout}
      className="bg-red-500 text-wihte px-4 py-2 rounded-lg hover:bg-red-600 transition">Logout</button>
    </div>
  );
};

export default Home;
