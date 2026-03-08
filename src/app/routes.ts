import { createBrowserRouter } from "react-router";
import OnboardingLayout from "./pages/onboarding/OnboardingLayout";
import SpaceCreation from "./pages/onboarding/SpaceCreation";
import IdentityPhase from "./pages/onboarding/IdentityPhase";
import ModulePicker from "./pages/onboarding/ModulePicker";
import ContentInjection from "./pages/onboarding/ContentInjection";
import Launchpad from "./pages/onboarding/Launchpad";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import Monitor from "./pages/dashboard/Monitor";
import Configure from "./pages/dashboard/Configure";
import Content from "./pages/dashboard/Content";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: OnboardingLayout,
    children: [
      { index: true, Component: SpaceCreation },
      { path: "identity", Component: IdentityPhase },
      { path: "modules", Component: ModulePicker },
      { path: "content", Component: ContentInjection },
      { path: "launch", Component: Launchpad },
    ],
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Monitor },
      { path: "configure", Component: Configure },
      { path: "content", Component: Content },
    ],
  },
]);