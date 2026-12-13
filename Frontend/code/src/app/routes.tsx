import { createBrowserRouter } from "react-router";
import AppLayout from "../components/AppLayout";
import LandingPage from "../pages/LandingPage";
import DashboardPage from "../pages/DashboardPage";
import CreateBriefPage from "../pages/CreateBriefPage";
import AnalysisPage from "../pages/AnalysisPage";
import ClarificationsPage from "../pages/ClarificationsPage";
import FinalBriefPage from "../pages/FinalBriefPage";
import NotFoundPage from "../pages/NotFoundPage";
import LoginPage from "../pages/LoginPage";
import ProfilePage from "../pages/ProfilePage";

export const router = createBrowserRouter([
  { path: "/", Component: LandingPage },
  { path: "/login", Component: LoginPage },
  {
    Component: AppLayout,
    children: [
      { path: "/dashboard", Component: DashboardPage },
      { path: "/briefs/new", Component: CreateBriefPage },
      { path: "/analysis", Component: AnalysisPage },
      { path: "/clarifications", Component: ClarificationsPage },
      { path: "/final-brief", Component: FinalBriefPage },
      { path: "/profile", Component: ProfilePage },
    ],
  },
  { path: "*", Component: NotFoundPage },
]);
