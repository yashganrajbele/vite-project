import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../../layouts/AppLayout";
import WelcomePage from "../../features/welcome/pages/WelcomePage";
import { RequireAuth } from "../../shared/components/RequireAuth";

export const router = createBrowserRouter([
  {
    path: "/",

    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),

    children: [
      {
        index: true,
        element: <WelcomePage />,
      },
    ],
  },
]);
