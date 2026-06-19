import { Outlet } from "react-router-dom";
import { logout } from "../features/auth/keycloak/keycloakService";

function AppLayout() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b p-4">
        <h1 className="font-semibold">My Application</h1>
        <button onClick={() => void logout()}>Logout</button>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
