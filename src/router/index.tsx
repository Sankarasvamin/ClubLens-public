import { Navigate, createBrowserRouter } from "react-router";

import AppLayout from "../components/AppLayout";
import RequireAuth from "../components/auth/RequireAuth";
import AuthPage from "../pages/AuthPage";
import AboutPage from "../pages/AboutPage";
import ClubDetailPage from "../pages/ClubDetailPage";
import ProfilePage from "../pages/ProfilePage";
import ExplorePage from "../views/ExplorePage";
import ClubPlaceholderPage from "../views/ClubPlaceholderPage";

const studentShell = <AppLayout role="student" />;

export const router = createBrowserRouter([
  {
    path: "/auth",
    element: <AuthPage />,
  },
  {
    path: "/login",
    element: <Navigate to="/auth" replace />,
  },
  {
    path: "/club/:id",
    element: <ClubDetailPage />,
  },
  {
    path: "/",
    element: studentShell,
    children: [
      { index: true, element: <Navigate to="/about" replace /> },
      {
        path: "explore",
        element: <ExplorePage />,
      },
      {
        path: "match",
        element: (
          <ClubPlaceholderPage
            eyebrow="Redacted Module"
            title="Match module is omitted in the public snapshot"
            description="The production repository contains the actual matching pipeline, vector processing logic, and backend integration. They are intentionally excluded here to avoid exposing proprietary recommendation logic."
          />
        ),
      },
      {
        path: "blindbox",
        element: (
          <ClubPlaceholderPage
            eyebrow="Redacted Module"
            title="BlindBox module is omitted in the public snapshot"
            description="The production repository contains the full blindbox reveal flow, backend RPC integration, scoring logic, and feedback pipeline. Those parts are not included in this public-safe version."
          />
        ),
      },
      {
        path: "me",
        element: (
          <RequireAuth>
            <ProfilePage />
          </RequireAuth>
        ),
      },
      {
        path: "about",
        element: <AboutPage />,
      },
    ],
  },
]);
