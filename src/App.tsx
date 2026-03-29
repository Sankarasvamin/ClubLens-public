import { RouterProvider } from "react-router/dom";

import { MatchCountProvider } from "./context/MatchCountContext";
import { AuthProvider } from "./contexts/AuthContext";
import { router } from "./router";

export default function App() {
  return (
    <AuthProvider>
      <MatchCountProvider>
        <RouterProvider router={router} />
      </MatchCountProvider>
    </AuthProvider>
  );
}
