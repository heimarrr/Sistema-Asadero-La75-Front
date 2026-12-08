import { useNavigate, Outlet } from "react-router-dom";
import { Navbar } from "./components/Navbar/Navbar";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { useAuth } from "@/context/AuthContext";
import "./MainLayout.css";

function MainLayout() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="ml-root">
      <Sidebar logout={handleLogout} />

      <div className="ml-right">
        <Navbar logout={handleLogout} />

        <main className="ml-main">
          <div className="ml-card">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
