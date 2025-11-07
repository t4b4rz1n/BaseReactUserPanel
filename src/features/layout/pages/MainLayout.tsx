import { Outlet, useLocation } from "react-router-dom";
import { Appbar } from "../components";
import HackerBackground from "../../workers/components/HackerBackground";
import { PrivateRoute } from "../../auth/components";

const MainLayout = () => {
  const location = useLocation();
  const isTemplatesPage = location.pathname.startsWith("/templates");

  return (
    <div className={` text-white min-h-screen font-sans relative`}>
      <HackerBackground />
      <div className="relative z-10">
        <Appbar isTemplatesPage={isTemplatesPage} />
        <main>
          <PrivateRoute>
            {isTemplatesPage ? (
              <Outlet />
            ) : (
              <div className="max-w-[87.5rem] mx-auto px-4">
                <Outlet />
              </div>
            )}
          </PrivateRoute>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
