import { useEffect, useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import { Navbar } from "./components/Navbar/Navbar";
import { Sidebar } from "./components/Sidebar/Sidebar";
import MobileNav from "./components/MobileNav/MobileNav";
import { useAuth } from "@/context/AuthContext";

function MainLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { logout } = useAuth();

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="ml-root">
      <Sidebar logout={handleLogout} />

      <div className="ml-right">
        <Navbar
          logout={handleLogout}
          onMenuClick={() => setMobileNavOpen(true)}
          menuOpen={mobileNavOpen}
        />

        <main className="ml-main">
          <div className="ml-card">
            <Outlet />
          </div>
        </main>
      </div>

      <MobileNav
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        logout={handleLogout}
      />
    </div>
  );
}

export default MainLayout;
