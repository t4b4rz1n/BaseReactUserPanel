import { Outlet } from "react-router-dom";
import { PrivateRoute } from "../../auth/components";
import { Appbar } from "../components";

const MainLayout = () => {
  return (
    <div className={` text-white min-h-screen font-sans relative`}>
      <div className="relative z-10">
        <Appbar />
        <main>
          <PrivateRoute>
            <div className="max-w-[87.5rem] mx-auto px-4">
              <Outlet />
            </div>
          </PrivateRoute>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
